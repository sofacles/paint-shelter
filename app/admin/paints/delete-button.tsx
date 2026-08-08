'use client';
import { deletePaint } from '@/app/admin/paints/actions'

const DeleteButton = ({ paintId }: { paintId: string }) => {
    return (
        <form action={deletePaint}>
            <input type="hidden" name="_id" value={paintId} />
            <button
                className="bg-emerald-400 border-2 rounded-md p-1  hover:border-red-500"
                type="submit"
            >
                Delete
            </button>
        </form>
    );
};

export default DeleteButton;