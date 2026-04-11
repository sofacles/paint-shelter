'use client';

import type { PaintTileProps } from '@/lib/types';
import ComplementaryColor from "@/lib/OppositeColor";

export const ImageTile = ({ paintUnit }: PaintTileProps) => {
    const { name, rgb, zipCode } = paintUnit;
    const rgbStyle = {
        backgroundColor: `#${rgb}`,
    };

    const tileTextStyle = {
        color: "#333",
    };

    if (rgb) {
        tileTextStyle.color = `#${ComplementaryColor(rgb)}`;
    }

    return (

        <div className={`p-4 h-64 m-2 min-h-full`} style={rgbStyle}>
            {paintUnit.imageName ? (
                <img alt="paint color" width={200} src={`/paintImages/${paintUnit.imageName}.jpeg`} />
            ) : (
                <img
                    alt="paint color"
                    className="opacity-0"
                    width={200}
                    src={`uploads/blank.png`}
                />
            )}
            <div className="relative bottom-2 right-2"></div>
            <div className="p-0 m-0 w-full mb-4" style={tileTextStyle}>
                {name}, {zipCode}
            </div>
        </div>
    );
};
