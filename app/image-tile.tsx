import { useRouter } from 'next/navigation'
import type { PaintTileProps } from '@/lib/types';
import ComplementaryColor from "@/lib/opposite-color";
import MessageSendIcon from "@/public/message-send";

export const ImageTile = ({ paint }: PaintTileProps) => {
    const { name, rgb, zipCode } = paint;
    const router = useRouter();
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

            <div className="flex p-0 m-0 w-full my-4" style={tileTextStyle}>
                {name}, {zipCode}  <button onClick={() => router.push(`/send-message/${paint._id}`)}><MessageSendIcon />
                </button>
            </div>
        </div>
    );
};
