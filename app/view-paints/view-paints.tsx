"use client"
import { useState, useEffect } from 'react'
import { ImageTile } from './image-tile';
import type { PaintType, ZipCodeFieldsType } from '@/lib/types';
import ZipCode from '../client/zip-code';



export type PaintSPAPropsType = {
    initialPaints: Array<PaintType>
}

export function ViewPaints({ initialPaints }: PaintSPAPropsType) {
    const [zipObj, setZipObj] = useState<ZipCodeFieldsType>({
        zipCode: "98122",
        milesFrom: 20,
    });

    const handleZipCodeChange = (distance: number, zip: string) => {
        setZipObj({ milesFrom: distance, zipCode: zip });

        //document.cookie = `zipCode=${zip}`;
    };
    let theTiles = initialPaints?.map((chip) => {
        return <ImageTile key={chip._id.toString()} paint={chip} />;
    });
    return (
        <>
            <ZipCode onUpdated={handleZipCodeChange} value={zipObj} />
            <div className="flex justify-around flex-wrap"> {theTiles}</div>
        </>
    );

}

