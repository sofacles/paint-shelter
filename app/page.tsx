import clientPromise from '@/lib/dbAccess'
import type { PaintType } from '@/lib/types';
import { ImageTile } from '@/app/client/ImageTile';
import { PaintSPA } from "@/app/client/ViewPaintSPA"



export default async function Home() {


  const client = await clientPromise
  const db = client.db('paints')
  const allPaintChips = await db.collection('paintCans').find({}).toArray()
  const allPaints: Array<PaintType> = allPaintChips.map((p: PaintType) => ({ _id: p._id.toString(), name: p.name, imageName: p.imageName, brand: p.brand }))


  let theTiles = allPaints?.map((chip: PaintType) => {
    return <ImageTile key={chip._id.toString()} paintUnit={chip} />;
  });

  return (
    <div className="flex justify-around flex-wrap"> {theTiles}
      <PaintSPA initialPaints={allPaints} />
    </div>)
}