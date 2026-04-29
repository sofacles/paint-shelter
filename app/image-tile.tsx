import type { PaintTileProps } from '@/lib/types';
import ComplementaryColor from "@/lib/opposite-color";

export const ImageTile = ({ paint }: PaintTileProps) => {
    const { name, rgb, zipCode } = paint;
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

        <div className={`p-4 h-64 m-2`} style={rgbStyle}>
            {paint.imageName.length > 0 ? (
                <img alt="paint color" className="max-h-[90%]" width={200} src={paint.imageName} />
            ) : (
                <img
                    alt="paint color"
                    className="opacity-0"
                    width={200}
                    src={paint.imageName}
                />
            )}
            <div className="relative bottom-2 right-2"></div>
            <div className="p-0 m-0 w-full mb-4" style={tileTextStyle}>
                {name}, {zipCode}
            </div>
        </div>
    );
};
