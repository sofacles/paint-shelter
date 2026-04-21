'use server'

import { v4 as uuidv4 } from "uuid";
import clientPromise from '@/lib/dbAccess'
import type { AdminPaintType, NewPaint, PersonWithEmail } from '@/lib/types';
import { ObjectId, type Document } from 'mongodb'
import { revalidatePath } from "next/cache";

//TODO convert this to a route handler.  When you use server actions, at least POST server actions, the framework forces
// a reload of whatever URL your submit handler POSTs to.  Which Claude says is better, since it shows the user the latest data,
// but I show a thank you page with no data on it. 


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