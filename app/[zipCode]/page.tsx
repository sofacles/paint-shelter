export const revalidate = 3;

import { ViewPaints } from '@/app/latest-paints/view-paints'
import type { PaintType, ZipCodeType } from '@/lib/types';
import { convertToPaintType } from '@/lib/server-utils';
import mongoClientConnection from '@/lib/dbAccess';
import GetDistanceBetween from '@/lib/distanceCalculator';
import { MAX_SEARCH_DISTANCE } from '@/lib/constants';

type ViewPaintsForZipCodeProps = { params: Promise<{ zipCode: string }> };

const ViewPaintForZipCode = async (props: ViewPaintsForZipCodeProps) => {
    const { params } = props;
    const { zipCode } = await params;
    const client = await mongoClientConnection
    const db = client.db('paints')
    const allPaintChipsPromise = db.collection<PaintType>('paintCans').find({ emailConfirmed: true }).toArray();
    const searchZipCodesPromise = db.collection<ZipCodeType>('postalCode').find({}).toArray();

    const [allPaintChips, allZipCodes] = await Promise.all([allPaintChipsPromise, searchZipCodesPromise]);
    const searchZipCode = allZipCodes.filter((z) => z.zip === zipCode)?.[0] || null;

    if (!searchZipCode) {
        return <div>We don't have that zip code</div>
    } else {
        const { lat: searchLatitude, lng: searchLongitude } = searchZipCode;
        const allPaints: Array<PaintType> = allPaintChips
            .filter((pt) => {
                const zipForThisPaint = allZipCodes.find((z) => ((z.zip) === pt.zipCode))
                if (zipForThisPaint) {
                    const distanceToThisPaint = GetDistanceBetween(searchLatitude, searchLongitude, zipForThisPaint?.lat, zipForThisPaint.lng);
                    if (distanceToThisPaint <= MAX_SEARCH_DISTANCE) {
                        return pt;
                    }
                }
                return undefined;
            })
            .map((p) => {
                return convertToPaintType(p)
            });

        return <ViewPaints initialPaints={allPaints} />;
    }

}

export default ViewPaintForZipCode;