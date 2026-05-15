
import mongoClientConnection from '@/lib/dbAccess'
import { ObjectId } from 'mongodb'
import { AdminPaintType } from './types';
import { convertToAdminPaintType } from '@/lib/server-utils';

export const getCombinedPaintAndEmail = async (paintID: string) => {
    const client = await mongoClientConnection
    const db = client.db('paints')

    const combinedPaintAndEmail = await db.collection('paintCans').aggregate<AdminPaintType>([
        {
            $match: {
                _id: new ObjectId(paintID)
            }
        },
        {
            $lookup: {
                from: 'personsWithEmails',       // the collection to join
                localField: 'emailRef',        // field in paintCans
                foreignField: '_id',           // field in personWithEmail
                as: 'person'                   // output array field name
            }
        },
        {
            $unwind: '$person'               // flatten the array to a single object
        },
        {
            $project: {                      // shape the output
                brand: 1,
                email: '$person.email',
                emailConfirmed: '$person.emailConfirmed',
                emailRef: 1,
                imageName: 1,
                name: 1,
                postedOn: 1,
                quantity: 1,
                rgb: 1,
                sheen: 1,
                token: '$person.secret',
                zipCode: 1
            }
        }
    ])
        .toArray();


    return combinedPaintAndEmail.length > 0 ? convertToAdminPaintType(combinedPaintAndEmail[0]) : null;

}