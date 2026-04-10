import clientPromise from '@/lib/dbAccess'
import type { PaintType } from '@/lib/types';
import { ImageTile } from '@/app/server/ImageTile';

export default async function Home() {

  const client = await clientPromise
  const db = client.db('paints')
  const allPaints = await db.collection('paintCans').find({}).toArray()


  let theTiles = allPaints?.map((chip: PaintType) => {
    return <ImageTile key={chip._id} paintUnit={chip} />;
  });

  return (
    <div className="flex justify-around flex-wrap"> {theTiles}</div>)
}