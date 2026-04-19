// In nextjs, if your form calls a server action to post its results, then under the hood, it is calling a making a POST to whatever
// url your form is on, which means you need a server route to handle that URL.  That's what this component is.
import { PaintSPA } from "@/app/client/ViewPaintSPA"

export default async function GiveAwayPage() {
    return <PaintSPA initialPaints={[]} />
}