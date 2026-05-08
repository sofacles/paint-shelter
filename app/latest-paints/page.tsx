import { ViewPaints } from '@/app/latest-paints/view-paints'
import type { PaintType } from '@/lib/types';
import { convertToPaintType } from '@/lib/server-utils';
import mongoClientConnection from '@/lib/dbAccess';

const ViewPaintRoot = async () => {
  const client = await mongoClientConnection
  const db = client.db('paints')
  const allPaintChips = await db.collection<PaintType>('paintCans').find({ emailConfirmed: true }).toArray()
  const allPaints: Array<PaintType> = allPaintChips.map((p) => {
    return convertToPaintType(p)
  });

  return <ViewPaints initialPaints={allPaints} />;
}

export default ViewPaintRoot;