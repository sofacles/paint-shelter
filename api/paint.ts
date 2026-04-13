
'use server'

import clientPromise from '@/lib/dbAccess'
import type { NewPaint } from '@/lib/types';


export async function addNewPaint(newPaint: NewPaint) {
    const client = await clientPromise;
    const db = client.db('paints');
    const adjustedPaint = {
        ...newPaint,

    }

    try {
        const result = await db.collection('paintCans').insertOne(newPaint)
    } catch (err) {
        return { success: true, error: `${err}` }
    }



}