import { ObjectId } from 'mongodb'
import { MessageAboutPaintType } from '@/lib/types'
import mongoClientConnection from '@/lib/dbAccess'
import AdminMessageRow from '@/app/admin/messages/admin-message-row';
import { convertToMessageAboutPaintType } from '@/lib/server-utils';

const Page = async () => {
    const client = await mongoClientConnection
    const db = client.db('paints')
    //experiment: can I recreate the repro the wrong message problem?
    const allMessaages = await db.collection('paintCans')
        .aggregate<MessageAboutPaintType>([
            {
                $lookup: {
                    from: 'messages',
                    localField: '_id',
                    foreignField: 'paintId',
                    as: 'message'
                }
            },
            {
                $unwind: '$message'
            },
            //look up the donor
            {
                $lookup: {
                    from: 'personsWithEmails',
                    localField: 'emailRef',
                    foreignField: '_id',
                    as: 'donor'
                }
            },
            { $unwind: '$donor' },
            //look up the recipient
            {
                $lookup: {
                    from: 'personsWithEmails',
                    localField: 'message.interestedPartyEmail',
                    foreignField: '_id',
                    as: 'recipient'
                }
            },
            { $unwind: '$recipient' },
            {
                $project: {
                    paintId: '$_id',
                    name: 1,
                    postedOn: 1,
                    donorEmail: '$donor.email',
                    recipientEmail: '$recipient.email',
                    recipientEmailConfirmed: '$recipient.emailConfirmed',
                    messageId: '$message._id',
                    messageText: '$message.text',

                }
            }
        ]).toArray();


    const allTheMessages: Array<MessageAboutPaintType> = allMessaages.map((p) => {
        return convertToMessageAboutPaintType(p)
    });
    let thePaints = allTheMessages.map((msg) => {
        return <AdminMessageRow key={msg.messageId} messageInfo={msg} />;
    });

    return (
        <div id="admin-layout" className="h-screen">
            <table>
                <thead>
                    <tr>
                        <th>Paint ID</th>
                        <th>Paint Name</th>
                        <th>Message Text</th>
                        <th>Donor Email</th>
                        <th>Recipient Email</th>
                        <th>Recipient Email Confirmed</th>
                        <th>Message ID</th>
                    </tr>
                </thead>
                <tbody>{thePaints}</tbody>
            </table>
        </div>
    );
};

export default Page;
