import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";
import mongoClientConnection from '@/lib/dbAccess'
import { getCombinedPaintAndEmail } from '@/lib/get-combined-paint-and-email'

export async function POST(request: NextRequest) {
    const wtf = await request.json();
    const { paintId, emailConfirmed: isEmailConfirmed } = wtf
    const client = await mongoClientConnection;
    const db = client.db('paints');
    const theCorrespondingPersonWithEmailAndPaint = await getCombinedPaintAndEmail(paintId);
    if (theCorrespondingPersonWithEmailAndPaint) {
        try {
            // Set emailConfirmed on the PersonWithEmail
            const updatedPersonWithEmailResult = await db.collection('personsWithEmails').findOneAndUpdate(
                { _id: new ObjectId(theCorrespondingPersonWithEmailAndPaint.emailRef) },
                { $set: { emailConfirmed: isEmailConfirmed } },
                { returnDocument: 'after' }
            );

            //set emailConfirmed on the Paint document
            const updatedPaintDocument = await db.collection('paintCans').findOneAndUpdate({ _id: new ObjectId(paintId) },
                { $set: { emailConfirmed: isEmailConfirmed } },
                { returnDocument: 'after' })

            revalidatePath('/');

            return NextResponse.json({
                success: true,
                updatedPersonWithEmailResult: updatedPersonWithEmailResult?._id,
                updatedPaintDocument: updatedPaintDocument?._id
            })

        } catch (err) {
            console.error(err);
            return NextResponse.json({
                success: true,
                err
            })
        }
    }
    return NextResponse.json({ success: false, err: 'No such paint found' })
}


