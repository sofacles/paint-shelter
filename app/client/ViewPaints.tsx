
'use client'
import { useState, useEffect } from "react";
import { PaintType, ZipCodeFieldsType } from "@/lib/types";
import ZipCode from "./ZipCode";
import { ImageTile } from "./ImageTile";

export type ViewPaintsPropsType = {
    initialPaints: Array<PaintType>
}

function ViewPaints({ initialPaints }: ViewPaintsPropsType) {
    const [paints, setPaints] = useState<PaintType[]>(initialPaints);
    // const zipCodeCookie = window.document.cookie
    //     .split(";")
    //     .find((x) => x.includes("zipCode") && x.split("=")[1].length === 5);
    //const existingZipCode = zipCodeCookie?.split("=")[1];

    const [zipObj, setZipObj] = useState<ZipCodeFieldsType>({
        zipCode: "98122",
        milesFrom: 20,
    });

    // useEffect(() => {
    //     fetch(`/api/paints?zipCode=${zipObj.zipCode}&milesFrom=${zipObj.milesFrom}`)
    //         .then((resp) => resp.json())
    //         .then((data) => {
    //             setPaints(data);
    //         });
    // }, [zipObj.milesFrom, zipObj.zipCode]);

    const handleZipCodeChange = (distance: number, zip: string) => {
        setZipObj({ milesFrom: distance, zipCode: zip });
        debugger;

        //document.cookie = `zipCode=${zip}`;
    };

    let theTiles = paints?.map((chip) => {
        return <ImageTile key={chip._id.toString()} paintUnit={chip} />;
    });
    return (
        <>
            <ZipCode onUpdated={handleZipCodeChange} value={zipObj} />

            <div className="flex justify-around flex-wrap"> {theTiles}</div>
        </>
    );
}

export default ViewPaints;
