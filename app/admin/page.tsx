import clientPromise from '@/lib/dbAccess'
import type { PaintType, AdminPaintType } from '@/lib/types';
import PaintChipAdmin from '@/app/admin/paints/page'
import { ImageTile } from '@/app/client/ImageTile';
import AdminSPA from "@/app/client/admin/AdminSPA"
import ServerNavBar from "@/app/server/NavBar";


export default async function Home() {


  const client = await clientPromise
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
  ]).toArray()

  const allPaints: Array<AdminPaintType> = paintsWithEmails.map((p) => {
    return {
      _id: p._id.toString(),
      emailConfirmed: p.emailConfirmed,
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

  let theTiles = allPaints?.map((chip: AdminPaintType) => {
    return <ImageTile key={chip._id.toString()} paint={chip} />;
  });

  return (
    <div>
      <PaintChipAdmin />

      <AdminSPA initialPaints={allPaints} />
    </div>)
}