import { after, NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from "uuid";
import sharp from "sharp";
import mongoClientConnection from '@/lib/dbAccess'
import type { AdminPaintType, NewPaint, PersonWithEmail } from '@/lib/types';
import type { Document } from 'mongodb'
import { ObjectId } from 'mongodb';
import { del, put } from "@vercel/blob";
import { revalidatePath } from 'next/cache';
import { Resend } from 'resend';
import dotEnv from "dotenv";
import { BASE_URL, BLANK_PNG_URL } from '@/lib/constants'
import { getBaseURL } from '@/lib/server-utils'

dotEnv.config();

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const getFormString = (fieldName: string) => String(formData.get(fieldName)) ?? '';

  const eMail = getFormString("email");
  const client = await mongoClientConnection;
  const db = client.db('paints');
  //First, save their email - TODO: decide whether we consider a previously existing email to be reused.  This might be handy for blocking problem users.
  let personWithEmail: PersonWithEmail = {
    email: eMail || '',
    secret: uuidv4(),
    emailConfirmed: false
  }

  let personWithEmailResult: Document;

  try {
    personWithEmailResult = await db.collection('personsWithEmails').insertOne(personWithEmail);
  } catch (err) {
    console.error("Unable to save a new personWithEmail");
    console.error(err)
    return NextResponse.json({ success: false, error: `${err}` });
  }

  try {
    const newPaint: NewPaint = {
      brand: getFormString("brand"),
      email: personWithEmail.email,
      emailConfirmed: false,
      emailRef: personWithEmailResult._id,
      imageName: BLANK_PNG_URL,
      rgb: getFormString("rgb"),
      name: getFormString("name"),
      quantity: getFormString("quantity"),
      sheen: getFormString("sheen"),
      zipCode: getFormString("zipCode")
    }

    const imageFile = formData.get('uploadPhoto') as File | null
    if (imageFile) {
      const newFileName = `p${uuidv4()}.webp`;
      const buffer = await imageFile.arrayBuffer();

      const resized = await sharp(Buffer.from(buffer))
        .resize(200, 200, { fit: 'inside', withoutEnlargement: true })
        .rotate()
        .webp()
        .toBuffer()
      const blob = await put(newFileName, resized, {
        access: 'public'
      })

      newPaint.imageName = blob.url;
    }

    const result = await db.collection('paintCans').insertOne({
      ...newPaint,
      emailRef: personWithEmailResult.insertedId
    });
    revalidatePath("/")
    after(async () => {
      sendConfirmationEmail(newPaint.email, result.insertedId.toString(), personWithEmail.secret)
    })
    return NextResponse.json({ success: true, newPaint: newPaint, result: result.insertedId.toString() })

  } catch (err) {
    return NextResponse.json({ success: false, error: `${err}` })
  }
}

export async function sendConfirmationEmail(toAddress: string, paintId: string, slug: string) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const confirmUrl = `${getBaseURL()}/confirm-donor-email?email=${encodeURIComponent(toAddress)}&token=${slug}&paintId=${paintId}`
  const deleteUrl = `${getBaseURL()}/delete-paint?paintId=${paintId}&token=${slug}`;


  const html = `<html><body><h1>Thanks for posting your paint.</h1> 
                <div>
                Please <a href=${confirmUrl}>confirm your email</a > and we'll start showing your paint to people within 20 miles of your zipcode.</div>
                <p>If the link above doesn't work, try opening another tab and pasting ${confirmUrl} into the address bar.</p>
                <div>
                  When you've successfully gotten rid of your paint, please click this link to <a href=${deleteUrl} >delete your paint.</a > 
               </div>
                <p>If the link above doesn't work either, try pasting ${deleteUrl} into the address bar.</p>
              </body><html>`;
  await resend.emails.send({
    from: `noreply@${BASE_URL}`,
    to: toAddress,
    subject: "Please confirm your email",
    html,
    text: "thanks"

  })
}

export async function DELETE(request: NextRequest) {
  const formData = await request.formData()
  const paintID = String(formData.get("paintID")) ?? "";
  const providedToken = String(formData.get("token")) ?? "";
  const client = await mongoClientConnection;
  const db = client.db('paints');

  try {
    const paint = await db.collection('paintCans')
      .aggregate<AdminPaintType>([
        {
          $match: {
            _id: new ObjectId(paintID)
          }
        },
        {
          $lookup: {
            from: 'personsWithEmails',
            localField: 'emailRef',
            foreignField: '_id',
            as: 'person'
          }
        },
        { $unwind: '$person' },
        {
          $project: {
            name: 1,
            brand: 1,
            rgb: 1,
            sheen: 1,
            quantity: 1,
            zipCode: 1,
            imageName: 1,
            postedOn: 1,
            email: '$person.email',
            emailConfirmed: '$person.emailConfirmed',
            emailRef: 1,
            token: '$person.secret'
          }
        }
      ]).toArray();
    const thePaint = paint[0];

    if (!thePaint || thePaint.token !== providedToken) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const imageUrl = thePaint.imageName;
    if (imageUrl !== BLANK_PNG_URL) {
      await del(imageUrl);
    }

    const deletePersonWithEmailResult = db.collection('personsWithEmails').findOneAndDelete({ _id: new ObjectId(thePaint.emailRef) })
    const deletePaintResult = db.collection('paintCans').findOneAndDelete({ _id: new ObjectId(paintID) });

    const batchResult = await Promise.all([deletePersonWithEmailResult, deletePaintResult]);
    return NextResponse.json({ success: true, batchResult });


  } catch (err) {
    return NextResponse.json({ success: false, error: `${err} ` });

  }
}