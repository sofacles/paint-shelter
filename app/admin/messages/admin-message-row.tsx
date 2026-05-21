import BTD from "@/app/admin/bordered-table-cell";
import type { MessageAboutPaintType } from '@/lib/types'



const AdminMessageRow = (props: { messageInfo: MessageAboutPaintType }) => {
    const { messageInfo } = props;

    return (
        <tr>
            <BTD>{messageInfo._id}</BTD>
            <BTD>{messageInfo.paintName}</BTD>
            <BTD>{messageInfo.messageText}</BTD>
            <BTD>{messageInfo.donorEmail}</BTD>
            <BTD>{messageInfo.recipientEmail}</BTD>
            <BTD>{messageInfo.recipientEmailConfirmed ? 'Yes' : 'No'}</BTD>
            <BTD>{messageInfo.zipCode}</BTD>
        </tr>
    );
};


export default AdminMessageRow;