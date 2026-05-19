import { after, NextRequest, NextResponse } from "next/server";
import dotEnv from 'dotenv';
import { v4 as uuidv4 } from "uuid";
import { Resend } from 'resend';
import { ObjectId, InsertOneResult } from 'mongodb'
import mongoClientConnection from "@/lib/dbAccess";
import { PersonWithEmail } from "@/lib/types";
import { BASE_URL } from '@/lib/constants'
import { getBaseURL } from "@/lib/server-utils";


dotEnv.config();
const { RESEND_API_KEY } = process.env;
export async function sendConfirmationEmailToPaintRecipient(toAddress: string, paintId: string, slug: string) {
    const resend = new Resend(RESEND_API_KEY);
    const confirmUrl = `${getBaseURL()}/confirm-recipient-email?email=${encodeURIComponent(toAddress)}&token=${slug}&paintId=${paintId}`
    const html = `<html><head>
    <style>a {color: blue;} a:hover {text-decoration:underline}</style> 
    </head><body><h1>Would you like this paint?</h1> 
                  <div>Please <a href="${confirmUrl}">confirm your email</a> and we'll pass your message on to the owner of the paint </div>
                  <div>If the link above doesn' work, try pasting this URL into your address bar: ${confirmUrl}.
                </body><html>`;
    await resend.emails.send({
        from: `noreply@${BASE_URL}`,
        to: toAddress,
        subject: "Please confirm your email",
        html,
        text: "thanks"

    })
}

export async function POST(request: NextRequest) {
    const formData = await request.formData();
    const getFormString = (fieldName: string) => String(formData.get(fieldName)) ?? '';
    const eMail = getFormString("email");
    const confirmEmail = getFormString("confirmEmail");
    const text = getFormString("text");
    if (!(eMail && confirmEmail && text)) {
        return NextResponse.json({ success: false, message: 'need all of these: email, confirmEmail and some text in the email' })
    }

    const paintId = getFormString('paintId');

    const client = await mongoClientConnection;
    const db = client.db('paints');
    //First, save their email
    let recipientWithEmail: PersonWithEmail = {
        email: eMail || '',
        secret: uuidv4(),
        emailConfirmed: false
    }

    let personWithEmailResult: InsertOneResult;

    try {
        //TODO: check if we already have this email.  If we do, we can skip this step.
        personWithEmailResult = await db.collection('personsWithEmails').insertOne(recipientWithEmail);
    } catch (err) {
        console.error("Unable to save a new personWithEmail");
        console.error(err)
        return NextResponse.json({ success: false, error: `${err}` });
    }

    const newMessage = {
        emailConfirmed: false,
        interestedPartyEmail: personWithEmailResult.insertedId,
        text: text,
        paintId: new ObjectId(paintId),
    };
    try {
        //save the message in the unconfirmed state
        await db.collection('messages').insertOne(newMessage);
    } catch (err) {
        console.error("Unable to save message");
        console.error(JSON.stringify(newMessage))
        console.error("Message:")
        console.error(err)
        return NextResponse.json({ success: false, error: `${err}` });
    }

    after(async () => {
        sendConfirmationEmailToPaintRecipient(eMail, paintId, recipientWithEmail.secret)
    })
    return NextResponse.json({ success: true, message: '' });


}