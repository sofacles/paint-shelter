'use client';
import { deleteMessage } from '@/app/admin/messages/actions'

const DeleteButton = ({ messageId }: { messageId: string }) => {
    console.log("DeleteButton loaded with messageId: ", messageId);
    return (
        <form action={deleteMessage}>
            <input type="hidden" name="_id" value={messageId} />
            <button
                className="bg-emerald-400 border-2 rounded-md p-1  hover:border-red-500"
                type="submit"
            >
                Delete bees
            </button>
        </form>
    );
};

export default DeleteButton;