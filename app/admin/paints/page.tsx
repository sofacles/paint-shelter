import { PaintType, AdminPaintType } from '@/lib/types'
import mongoClientConnection from '@/lib/dbAccess'
import AdminPaintCanRow from '@/app/admin/paints/admin-paint-can-row';
import { convertToAdminPaintType } from '@/lib/server-utils';

const PaintChipAdmin = async () => {
    const client = await mongoClientConnection
    const db = client.db('paints')
    const paintsWithEmails = await db.collection('paintCans').aggregate<AdminPaintType>([
        {
            $lookup: {
                from: 'personWithEmail',       // the collection to join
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
                token: '$person.token',
                zipCode: 1

            }
        }
    ])
        .toArray();

    const allPaints: Array<AdminPaintType> = paintsWithEmails.map((p) => {
        return convertToAdminPaintType(p)
    });
    let thePaints = allPaints.map((chip) => {
        return <AdminPaintCanRow key={chip._id} paint={chip} />;
    });

    return (
        <div id="admin-layout">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Image</th>
                        <th>donor PWE</th>
                        <th>Email confirmed</th>
                        <th>Commands</th>
                    </tr>
                </thead>
                <tbody>{thePaints}</tbody>
            </table>
        </div>
    );
};

export default PaintChipAdmin;
