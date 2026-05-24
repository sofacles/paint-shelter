import dotEnv from "dotenv"
import { after } from 'next/server';
import { revalidatePath } from 'next/cache'
import { Resend } from 'resend';
import mongoClientConnection from '@/lib/dbAccess'
import { AggregationCursor, ObjectId } from 'mongodb';
import { BASE_URL } from '@/lib/constants'
import { MessageAboutPaintType } from "@/lib/types";

//prevent this page from being prerendered, since it requires props
export const dynamic = 'force-dynamic'

export type ConfirmRecipientEmailPropsType = { searchParams: Promise<{ email?: string, token?: string, paintId?: string, messageId?: string }> };

dotEnv.config();
const { RESEND_API_KEY } = process.env;

const ConfirmRecipientEmailAddressAndSendMailToDonor = async ({ searchParams }: ConfirmRecipientEmailPropsType) => {
  const { token, paintId, email, messageId } = await searchParams;
  if (!token || token.length < 12 || !paintId || paintId.length < 12 || !email || email.length < 4) {
    return <div className="px-6 py-4" id="confirm-email-ssr">
      <p>Invalid request</p>
    </div>
  }
  const client = await mongoClientConnection
  const db = client.db('paints');


  //get their message and mark its email as confirmed
  const findThisMessageResult = await db.collection('messages').findOneAndUpdate({
    _id: new ObjectId(messageId),
    secret: token
  },
    { $set: { emailConfirmed: true } },
    { returnDocument: 'after' })

  if (findThisMessageResult == null) {
    return (
      <div className="px-6 py-4 h-screen" id="confirm-email-ssr">
        <p>We were unable to find your user profile</p>
      </div>
    )
  }

  after(async () => {
    let theMessageInQuestionAggregated: AggregationCursor<MessageAboutPaintType> | null = null;
    console.warn('after handler in confirm-recipient-email.tsx', paintId, messageId);
    //send an email to the donor. First, get the paint donor's email address

    try {
      theMessageInQuestionAggregated = await db.collection('paintCans')
        .aggregate<MessageAboutPaintType>([
          {
            $match: {
              _id: new ObjectId(paintId)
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
            $match: {
              'message._id': new ObjectId(messageId)
            }
          },
          {
            $lookup: {
              from: 'personsWithEmails',
              localField: 'emailRef',
              foreignField: '_id',
              as: 'donor'
            }
          },
          { $unwind: '$donor' },
          {
            $project: {
              postedOn: 1,
              donorEmail: '$donor.email',
              messageText: '$message.text',
              emailRef: 1,
              zipCode: 1
            }
          }
        ])
    } catch (error) {
      console.error('Error in confirm-recipient-email.tsx', error);
    }

    if (!theMessageInQuestionAggregated) {
      console.error('Error in confirm-recipient-email.tsx', 'was unable to aggregate the message in question');
      return;
    }

    console.warn('after handler in confirm-recipient-email.tsx was able to aggregate the message in question', paintId, messageId);
    const theMessageInQuestion = await theMessageInQuestionAggregated.toArray();
    const theMessage = theMessageInQuestion[0];
    console.warn('after handler was able to convert the aggregation to an array and get the first message', theMessage);
    if (theMessage) {
      const { donorEmail, messageText } = theMessage;
      console.warn('after handler was able to get the donor email and message text', donorEmail, messageText);
      await sendMessageToDonorInEmail(donorEmail, paintId, messageText)
    }

  })

  return (
    <div className="px-6 py-4 h-screen" id="confirm-email-ssr">
      <p>Email confirmed, thank you!</p>
    </div>
  );
}

export async function sendMessageToDonorInEmail(donorEmail: string, paintId: string, message: string) {
  console.warn('At the top of sendMessageToDonorInEmail in confirm-recipient-email.tsx', donorEmail, paintId, message);
  const resend = new Resend(RESEND_API_KEY);
  const html = `<html><head>
  <style>a {color: blue;} a:hover {text-decoration:underline}</style> 
  </head><body><h1>Hey, somebody is interested in your paint!</h1> 
                <div>${message} </div>
              </body><html>`;
  try {
    const resendResult = await resend.emails.send({
      from: `noreply@${BASE_URL}`,
      to: donorEmail,
      subject: `You got a bite on ${BASE_URL}`,
      html,
      text: "thanks"

    })
    console.warn('resendResult in sendMessageToDonorInEmail in confirm-recipient-email.tsx', JSON.stringify(resendResult));
  } catch (error) {
    console.error('Error in sendMessageToDonorInEmail in confirm-recipient-email.tsx', error);
  }

}

export default ConfirmRecipientEmailAddressAndSendMailToDonor;
