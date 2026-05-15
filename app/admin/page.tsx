import mongoClientConnection from '@/lib/dbAccess'
import type { AdminPaintType } from '@/lib/types';
import PaintChipAdmin from '@/app/admin/paints/page'
import { ImageTile } from '@/app/image-tile';
import AdminSPA from "@/app/client/admin/admin-spa"
import { convertToAdminPaintType } from '@/lib/server-utils';


export default async function Home() {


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
    return convertToAdminPaintType(p);
  });

  let theTiles = allPaints?.map((chip: AdminPaintType) => {
    return <ImageTile key={chip._id.toString()} paint={chip} />;
  });

  return (
    <div>
      <PaintChipAdmin />

      <AdminSPA initialPaints={allPaints} />
    </div>)
}