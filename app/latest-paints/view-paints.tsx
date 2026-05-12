"use client"

import { ImageTile } from '@/app/image-tile';
import type { PaintType } from '@/lib/types';
import ZipCode from '@/app/zip-code';

export type PaintSPAPropsType = {
    initialPaints: Array<PaintType>
}

export function ViewPaints({ initialPaints }: PaintSPAPropsType) {
    let theTiles = initialPaints?.map((chip) => {
        return <ImageTile key={chip._id.toString()} paint={chip} />;
    });
    return (
        <>
            <ZipCode />
            <div className="flex justify-around flex-wrap min-h-screen"> {theTiles}</div>
        </>
    );

}

