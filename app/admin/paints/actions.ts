'use server';

import { ObjectId } from 'mongodb'
import mongoClientConnection from '@/lib/dbAccess'
import { revalidatePath } from 'next/dist/server/web/spec-extension/revalidate';




export const deletePaint = async (formData: FormData) => {

    const client = await mongoClientConnection
    const db = client.db('paints')
    const rawId = formData.get('_id'); // Type: FormDataEntryValue | null

    // 1. Ensure the value exists and is a string
    if (typeof rawId === 'string' && ObjectId.isValid(rawId)) {
        const queryCondition = new ObjectId(rawId);
        // You can now safely pass 'queryCondition' to your query
        db.collection('paintCans').deleteOne({ _id: queryCondition });
        revalidatePath('/admin/paints');
        //return "Paint deleted successfully";
    } else {
        // Handle the missing, null, or invalid ID scenario
        const queryCondition = undefined;
        //throw new Error('id is null');
        //return "Paint deleted successfully";
    }
};

export const updateEmailConfirmedOnPaint = async (paintId: string, newEmailConfirmed: boolean) => {
    console.log("at the top of updateEmailConfirmedOnPaint, paintId: ", paintId, " emailConfirmed: ", newEmailConfirmed);
    const client = await mongoClientConnection
    const db = client.db('paints')
    const rawId = paintId;

    if (typeof rawId === 'string' && ObjectId.isValid(rawId)) {
        const queryCondition = new ObjectId(rawId);
        const thePaint = await db.collection('paintCans').findOne({ _id: queryCondition });
        if (!thePaint) {
            throw new Error(`Paint with ID ${paintId} not found.`);
        }
        let result = await db.collection('personsWithEmails').updateOne({ _id: thePaint.emailRef }, { $set: { emailConfirmed: newEmailConfirmed } });
        if (result.modifiedCount === 0) {
            throw new Error(`Failed to update emailConfirmed for person with ID ${thePaint.emailRef}.`);
        }
        result = await db.collection('paintCans').updateOne({ _id: queryCondition }, { $set: { emailConfirmed: newEmailConfirmed } });
        if (result.modifiedCount === 0) {
            throw new Error(`Failed to update emailConfirmed for paint with ID ${paintId}.`);
        }
        revalidatePath('/admin/paints');
        return result;
    } else {
        // Handle the missing, null, or invalid ID scenario
        const queryCondition = undefined;
        //throw new Error('id is null');
        return "Paint not updated successfully";
    }
};