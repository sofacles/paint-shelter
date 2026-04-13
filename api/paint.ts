
'use server'

import clientPromise from '@/lib/dbAccess'
import type { NewPaint } from '@/lib/types';


export async function addNewPaint(newPaint: NewPaint) {
    const client = await clientPromise;
    const db = client.db('paints');

    try {
        const result = await db.collection('paintCans').insertOne(newPaint);
        return { success: true, newPaint, result: result.insertedId }
    } catch (err) {
        return { success: false, error: `${err}` }
    }



}