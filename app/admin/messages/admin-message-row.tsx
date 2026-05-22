'use client'

import { useRouter } from "next/navigation";
import BTD from "@/app/admin/bordered-table-cell";
import type { MessageAboutPaintType } from '@/lib/types'

const AdminMessageRow = (props: { messageInfo: MessageAboutPaintType }) => {
    const { messageInfo } = props;
    const router = useRouter();

    const updateRecipientEmailConfirmed = async () => {
        const result = await fetch("/api/admin/messages", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                messageId: messageInfo.messageId,
                emailConfirmed: !messageInfo.recipientEmailConfirmed
            }),
        });

        if (result.ok) {
            router.refresh();
        } else {
            alert("update didn't work")
        }
    };

    return (
        <tr>
            <BTD>{messageInfo.paintId}</BTD>
            <BTD>{messageInfo.paintName}</BTD>
            <BTD>{messageInfo.messageText}</BTD>
            <BTD>{messageInfo.donorEmail}</BTD>
            <BTD>{messageInfo.recipientEmail}</BTD>
            <BTD><input type="checkbox" checked={messageInfo.recipientEmailConfirmed} onChange={updateRecipientEmailConfirmed} />{messageInfo.recipientEmailConfirmed ? 'Yes' : 'No'}</BTD>
            <BTD>{messageInfo.messageId}</BTD>
            <BTD>
                <button
                    className="bg-emerald-400 border-2 rounded-md p-1  hover:border-red-500"
                    onClick={async (e) => {
                        // const fd = new FormData()
                        // fd.append("paintID", paint._id)
                        // fd.append("token", paint.token)

                        // const a = await fetch("/api/paint", { method: "DELETE", body: fd })


                    }}
                >
                    delete
                </button>
            </BTD>
        </tr>
    );
};


export default AdminMessageRow;