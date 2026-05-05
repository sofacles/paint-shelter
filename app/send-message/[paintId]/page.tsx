import SendMessage from '../send-message'
import { getCombinedPaintAndEmail } from '@/lib/get-combined-paint-and-email';


export default async function SendMessagePage({ params }: { params: Promise<{ paintId: string }> }) {
    const { paintId } = await params
    const thePaint = await getCombinedPaintAndEmail(paintId);
    if (thePaint) {
        return <SendMessage paint={thePaint} />
    }
    return (<div>no such paint</div>)

}