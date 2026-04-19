'use server'

import { v4 as uuidv4 } from "uuid";
import clientPromise from '@/lib/dbAccess'
import type { AdminPaintType, NewPaint, PersonWithEmail } from '@/lib/types';
import { ObjectId, type Document } from 'mongodb'
import { revalidatePath } from "next/cache";


export async function addNewPaint(newPaint: NewPaint) {
    const client = await clientPromise;
    const db = client.db('paints');

    //First, save their email
    let personWithEmail: PersonWithEmail = {
        email: newPaint.email,
        secret: uuidv4(),
        emailConfirmed: false
    }

    let personWithEmailResult: Document;

    try {
        personWithEmailResult = await db.collection('personsWithEmails').insertOne(personWithEmail);
    } catch (err) {
        console.error("Unable to save a new personWithEmail");
        console.error(err)
        return { success: false, error: `${err}` }
    }

    try {
        const result = await db.collection('paintCans').insertOne({
            ...newPaint,
            emailRef: personWithEmailResult.insertedId
        });
        revalidatePath('/')
        return { success: true, newPaint: newPaint, result: result.insertedId.toString() }
    } catch (err) {
        return { success: false, error: `${err}` }
    }



}

export async function deletePaint(paintId: string) {
    const client = await clientPromise;
    const db = client.db('paints');

    try {
        const paint = await db.collection('paintCans')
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
                        rgb: 1,
                        sheen: 1,
                        quantity: 1,
                        zipCode: 1,
                        imageName: 1,
                        postedOn: 1,
                        email: '$person.email',
                        emailConfirmed: '$person.emailConfirmed',
                        emailRef: 1
                    }
                }
            ]).toArray();
        const thePaint = paint[0];


        const deletePersonWithEmailResult = db.collection('personsWithEmails').findOneAndDelete({ _id: new ObjectId(thePaint.emailRef) })
        const deletePaintResult = db.collection('paintCans').findOneAndDelete({ _id: new ObjectId(paintId) });

        const batchResult = await Promise.all([deletePersonWithEmailResult, deletePaintResult]);
        return { success: true, batchResult };


    } catch (err) {
        return { success: false, error: `${err}` }
    }

}