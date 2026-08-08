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