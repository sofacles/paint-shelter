import Link from 'next/link'
import type { PaintTileProps } from '@/lib/types';
import ComplementaryColor from "@/lib/opposite-color";
import MessageSendIcon from "@/app/send-message/message-send-icon";
import { BLANK_PNG_URL } from '@/lib/constants'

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

        <div className={`flex flex-col overflow-hidden p-4 h-72 m-2 w-60 rounded-md`} style={rgbStyle}>
            {paint.imageName.length > 0 ? (
                <img alt="paint color" className="min-h-0 object-contain" width={200} src={paint.imageName} />
            ) : (
                <img
                    alt="paint color"
                    width={200}
                    src={BLANK_PNG_URL}
                />
            )}

            <div className="flex p-0 m-0 w-full mt-auto shrink-0" style={tileTextStyle}>
                <div className='flex-1'>
                    <h4>{name}</h4>
                    <h5>{zipCode}</h5>
                </div>
                <Link className="self-end" href={`/send-message/${paint._id}`}>
                    <MessageSendIcon />
                </Link>
            </div>
        </div>
    );
};
