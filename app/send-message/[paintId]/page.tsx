import SendMessage from '../send-message'
import clientPromise from '@/lib/dbAccess'
import { ObjectId } from 'mongodb';
import { getCombinedPaintAndEmail } from '@/lib/get-combined-paint-and-email';

export default async function SendMessagePage({ params }: { params: Promise<{ paintId: string }> }) {
    const client = await clientPromise;
    const db = client.db("paints");
    const { paintId } = await params;
    const thePaint = await getCombinedPaintAndEmail(paintId);
    return <SendMessage paint={thePaint ?? null} />
}