import { NextRequest, NextResponse } from "next/server";
import mongoClientConnection from "@/lib/dbAccess";
import { ObjectId } from "mongodb";

//toggle the email confirmed status of the recipient
export async function PUT(request: NextRequest) {
    const { emailConfirmed, messageId } = await request.json();
    if (!messageId) {
        return NextResponse.json({ success: false, message: 'messageId is required' });
    }

    const client = await mongoClientConnection;
    const db = client.db('paints');
    const message = await db.collection('messages').findOneAndUpdate({ _id: new ObjectId(messageId) },
        { $set: { emailConfirmed: emailConfirmed } }, { returnDocument: 'after' });
    if (!message) {
        return NextResponse.json({ success: false, message: 'message not found' });
    }
    return NextResponse.json({ success: true, message: 'message updated' });
}