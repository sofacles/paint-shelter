import { PaintType, AdminPaintType } from '@/lib/types'
import clientPromise from '@/lib/dbAccess'
import AdminPaintCanRow from '@/app/admin/paints/AdminPaintCanRow';

const PaintChipAdmin = async () => {
    const client = await clientPromise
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
                name: 1,
                brand: 1,
                rgb: 1,
                sheen: 1,
                quantity: 1,
                zipCode: 1,
                imageName: 1,
                postedOn: 1,
                email: '$person.email',
                emailConfirmed: '$person.emailConfirmed'
            }
        }
    ])
        .toArray();

    const allPaints: Array<AdminPaintType> = paintsWithEmails.map((p) => {
        return {
            _id: p._id.toString(),
            emailConfirmed: p.emailConfirmed,
            emailRef: p.emailRef.toString(),
            email: p.email,
            rgb: p.rgb,
            name: p.name,
            imageName: p.imageName,
            brand: p.brand,
            quantity: p.quantity,
            sheen: p.sheen,
            zipCode: p.zipCode,
            postedOn: p.postedOn
        };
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
