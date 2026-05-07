import dotEnv from "dotenv"
import { after } from 'next/server';
import { Resend } from 'resend';
import mongoClientConnection from '@/lib/dbAccess'
import { ObjectId } from 'mongodb';
import { BASE_URL } from '@/lib/constants'
import { AdminPaintType } from "@/lib/types";

//prevent this page from being prerendered, since it requires props
export const dynamic = 'force-dynamic'

export type ConfirmRecipientEmailPropsType = { searchParams: Promise<{ email?: string, token?: string, paintId?: string }> };

dotEnv.config();
const { RESEND_API_KEY } = process.env;

const home = async ({ searchParams }: ConfirmRecipientEmailPropsType) => {
  const { token, paintId, email } = await searchParams;
  if (!token || token.length < 12 || !paintId || paintId.length < 12 || !email || email.length < 4) {
    return <div className="px-6 py-4" id="confirm-email-ssr">
      <p>Invalid request</p>
    </div>
  }
  const client = await mongoClientConnection
  const db = client.db('paints');
  //see if the slug matches the token
  const updatedRecipientPersonWithEmail = await db.collection('personsWithEmails').findOneAndUpdate(
    { email, secret: token },
    { $set: { emailConfirmed: true } },
    { returnDocument: 'after' });

  if (updatedRecipientPersonWithEmail == null) {
    return (
      <div className="px-6 py-4">
        <p>We were unable to find your user profile</p>
      </div>
    )
  }

  //get their message and mark its email as confirmed
  const findThisMessageResult = await db.collection('messages').findOneAndUpdate({ interestedPartyEmail: updatedRecipientPersonWithEmail._id },
    { $set: { emailConfirmed: true } },
    { returnDocument: 'after' })

  let foo: any = "unset";
  if (findThisMessageResult !== null) {
    foo = findThisMessageResult;
  }
  after(async () => {
    //send an email to the donor. First, get the paint donor's email address
    const bar = foo;
    const thePaintInQuestionAggregated = await db.collection('paintCans')
      .aggregate<AdminPaintType>([
        {
          $match: {
            _id: new ObjectId(paintId)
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
            imageName: 1,
            postedOn: 1,
            email: '$person.email',
            emailConfirmed: '$person.emailConfirmed',
            emailRef: 1
          }
        }
      ])
    const thePaintInQuestion = await thePaintInQuestionAggregated.toArray();


    console.log('paintId:', paintId, 'result:', JSON.stringify(thePaintInQuestion, null, 2));
    const thePaint = thePaintInQuestion[0];

    const { email: donorEmail } = thePaint;

    sendMessageToDonorInEmail(donorEmail, paintId, foo)
  })
  return (
    <div className="px-6 py-4" id="confirm-email-ssr">
      <p>Email confirmed, thank you!</p>
    </div>
  );
}

export async function sendMessageToDonorInEmail(donorEmail: string, paintId: string, message: string) {
  const resend = new Resend(RESEND_API_KEY);
  const html = `<html><head>
  <style>a {color: blue;} a:hover {text-decoration:underline}</style> 
  </head><body><h1>Hey, somebody is interested in your paint!</h1> 
                <div>${message} </div>
              </body><html>`;
  await resend.emails.send({
    from: `noreply@${BASE_URL}`,
    to: donorEmail,
    subject: `You got a bite on ${BASE_URL}`,
    html,
    text: "thanks"

  })
}

export default home;
