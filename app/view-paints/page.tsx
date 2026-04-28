import { ViewPaints } from '@/app/view-paints/view-paints'
import type { PaintType } from '@/lib/types';
import { convertToPaintType } from '@/lib/server-utils';
import clientPromise from '@/lib/dbAccess';

const ViewPaintRoot = async () => {
    const client = await clientPromise
    const db = client.db('paints')
    const allPaintChips = await db.collection<PaintType>('paintCans').find({}).toArray()
    const allPaints: Array<PaintType> = allPaintChips.map((p) => {
        return convertToPaintType(p)
    });

    return <ViewPaints initialPaints={allPaints} />;
}

export default ViewPaintRoot;