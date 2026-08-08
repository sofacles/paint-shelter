import { AdminPaintType } from '@/lib/types'
import mongoClientConnection from '@/lib/dbAccess'
import { convertToAdminPaintType } from '@/lib/server-utils';
import { deletePaint } from '@/app/admin/paints/actions'


const PaintChipAdmin = async () => {

    const imgStyle = {
        height: "90%",
    };

    const client = await mongoClientConnection
    const db = client.db('paints')
    const paintsWithEmails = await db.collection('paintCans').aggregate<AdminPaintType>([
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
                zipCode: 1,
            }
        }
    ]).toArray()

    const allPaints: Array<AdminPaintType> = paintsWithEmails.map((p) => {
        return convertToAdminPaintType(p)
    });

    //const deletePaintWithId = deletePaint.bind(null, paint._id.toString());



    let thePaints = allPaints.map((paint) => {
        return <tr key={`tr-${paint._id}`}>
            <td className="border px-4 py-2">
                {paint.name}
            </td>

            <td className="border px-4 py-2">
                {paint.imageName ? (
                    <img alt="paint color" style={imgStyle} src={paint.imageName} />
                ) : (
                    <div style={{backgroundColor: `#${paint.rgb}`,height: "30px", width: "160px", }}>just RGB somehow</div>
                )}
            </td>
            <td className="border px-4 py-2">{paint.email}</td>
            <td className="border px-4 py-2">
                email confirmed?
                <input
                    className="ml-2"
                    type="checkbox"
                    defaultChecked={paint.emailConfirmed}
                />
            </td>
            <td className="border px-4 py-2">
                <form action={deletePaint} method="POST">
                    <input type="hidden" name="_id" value={paint._id.toString()} />
                    <button
                        className="bg-emerald-400 border-2 rounded-md p-1  hover:border-red-500"
                    >
                        delete
                    </button>
                </form>
            </td>
        </tr>;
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
