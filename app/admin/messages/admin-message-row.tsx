'use client'

import { useRouter } from "next/navigation";
import type { MessageAboutPaintType } from '@/lib/types'
import DeleteButton from '@/app/admin/messages/delete-message-button'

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
            <td className="border px-4 py-2">{messageInfo.paintId}</td>
            <td className="border px-4 py-2">{messageInfo.paintName}</td>
            <td className="border px-4 py-2">{messageInfo.messageText}</td>
            <td className="border px-4 py-2">{messageInfo.donorEmail}</td>
            <td className="border px-4 py-2">{messageInfo.recipientEmail}</td>
            <td className="border px-4 py-2"><input type="checkbox" checked={messageInfo.recipientEmailConfirmed} onChange={updateRecipientEmailConfirmed} />{messageInfo.recipientEmailConfirmed ? 'Yes' : 'No'}</td>
            <td className="border px-4 py-2">{messageInfo.messageId}</td>
            <td className="border px-4 py-2">
                <DeleteButton messageId={messageInfo.messageId} />
            </td>
        </tr>
    );
};


export default AdminMessageRow;