import dotEnv from "dotenv"
import { after } from 'next/server';
import { revalidatePath } from 'next/cache'
import { Resend } from 'resend';
import mongoClientConnection from '@/lib/dbAccess'
import { ObjectId } from 'mongodb';
import { BASE_URL } from '@/lib/constants'
import { MessageAboutPaint } from "@/lib/types";

//prevent this page from being prerendered, since it requires props
export const dynamic = 'force-dynamic'

export type ConfirmRecipientEmailPropsType = { searchParams: Promise<{ email?: string, token?: string, paintId?: string }> };

dotEnv.config();
const { RESEND_API_KEY } = process.env;

const ConfirmRecipientEmailAddressAndSendMailToDonor = async ({ searchParams }: ConfirmRecipientEmailPropsType) => {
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

  after(async () => {

    //send an email to the donor. First, get the paint donor's email address
    const thePaintInQuestionAggregated = await db.collection('paintCans')
      .aggregate<MessageAboutPaint>([
        {
          $match: {
            _id: new ObjectId('69fcf1bf562af1685809d277')
          }
        },
        {
          $lookup: {
            from: 'messages',
            localField: '_id',
            foreignField: 'paintId',
            as: 'message'
          }
        },
        {
          $unwind: '$message'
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
            postedOn: 1,
            email: '$person.email',
            messageText: '$message.text',
            emailRef: 1,
            zipCode: 1
          }
        }
      ])
    const thePaintInQuestion = await thePaintInQuestionAggregated.toArray();
    const thePaint = thePaintInQuestion[0];
    if (thePaint) {
      const { email: donorEmail, messageText, zipCode } = thePaint;
      sendMessageToDonorInEmail(donorEmail, paintId, messageText)
      revalidatePath('/latest-paints');
      revalidatePath(`/${zipCode}`);
    }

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

export default ConfirmRecipientEmailAddressAndSendMailToDonor;
