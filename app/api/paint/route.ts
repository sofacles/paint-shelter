import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from "uuid";
import clientPromise from '@/lib/dbAccess'
import type { AdminPaintType, NewPaint, PersonWithEmail } from '@/lib/types';
import type { Document } from 'mongodb'
import { ObjectId } from 'mongodb';
import { put } from "@vercel/blob";
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const getFormString = (fieldName: string) => String(formData.get(fieldName)) ?? '';

  const eMail = getFormString("email");
  const client = await clientPromise;
  const db = client.db('paints');
  //First, save their email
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
      imageName: 'blank.png',
      rgb: getFormString("rgb"),
      name: getFormString("name"),
      quantity: getFormString("quantity"),
      sheen: getFormString("sheen"),
      zipCode: getFormString("zipCode")
    }

    const imageFile = formData.get('uploadPhoto') as File | null
    if (imageFile) {
      const extension = imageFile.name.substring(imageFile.name.lastIndexOf('.') + 1)
      const newFileName = `p${uuidv4()}.${extension}`;
      const blob = await put(newFileName, imageFile, {
        access: 'public',           // or 'private'
      })

      newPaint.imageName = blob.url;
    }

    const result = await db.collection('paintCans').insertOne({
      ...newPaint,
      emailRef: personWithEmailResult.insertedId
    });
    revalidatePath("/")
    return NextResponse.json({ success: true, newPaint: newPaint, result: result.insertedId.toString() })

  } catch (err) {
    return NextResponse.json({ success: false, error: `${err}` })
  }
}

export async function DELETE(request: NextRequest) {
  const formData = await request.formData()
  const paintID = String(formData.get("paintID")) ?? "";
  const client = await clientPromise;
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
            emailRef: 1
          }
        }
      ]).toArray();
    const thePaint = paint[0];


    const deletePersonWithEmailResult = db.collection('personsWithEmails').findOneAndDelete({ _id: new ObjectId(thePaint.emailRef) })
    const deletePaintResult = db.collection('paintCans').findOneAndDelete({ _id: new ObjectId(paintID) });

    const batchResult = await Promise.all([deletePersonWithEmailResult, deletePaintResult]);
    return NextResponse.json({ success: true, batchResult });


  } catch (err) {
    return NextResponse.json({ success: false, error: `${err}` });

  }
}