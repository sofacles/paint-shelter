'use server'

import mongoClientConnection from "@/lib/dbAccess";
import { ObjectId } from "mongodb";
import { revalidatePath } from 'next/dist/server/web/spec-extension/revalidate';


export async function deleteMessage(formData: FormData) {
console.log("deleteMessage called with formData: ", formData);
    let rawId = formData.get('_id');
    if (typeof rawId !== 'string' || !ObjectId.isValid(rawId)) {
        throw new Error('Invalid messageId');
    }
    const messageIdObj = new ObjectId(rawId);
    const client = await mongoClientConnection;
    const db = client.db('paints');
    const result = await db.collection('messages').deleteOne({ _id: messageIdObj });
    console.log(result);
    if (result.deletedCount === 1) {
        revalidatePath('/admin/messages');
    }
    // if (result.deletedCount === 1) {
    //     return "ok";
    // } else {
    //     return "broken";
    // }
}


