import { ObjectId, type Document } from 'mongodb'
import { revalidatePath } from "next/cache";
import mongoClientConnection from '@/lib/dbAccess'
import { getCombinedPaintAndEmail } from '@/lib/get-combined-paint-and-email'
import dotEnv from "dotenv";
import PaintChipAdmin from '@/app/admin/paints/page';

dotEnv.config()


export const convertToAdminPaintType = (mongoPaint: Document) => {
    return {
        _id: mongoPaint._id.toString(),
        brand: mongoPaint.brand,
        emailConfirmed: mongoPaint.emailConfirmed,
        email: mongoPaint.email,
        emailRef: mongoPaint.emailRef.toString(),
        postedOn: mongoPaint.postedOn,
        rgb: mongoPaint.rgb,
        imageName: mongoPaint.imageName,
        name: mongoPaint.name,
        quantity: mongoPaint.quantity,
        sheen: mongoPaint.sheen,
        token: mongoPaint.token,
        zipCode: mongoPaint.zipCode,
    };
}


export const convertToPaintType = (p: Document) => {
    return {
        _id: p._id.toString(),
        emailConfirmed: p.emailConfirmed,
        emailRef: p.emailRef.toString(),
        rgb: p.rgb,
        name: p.name,
        imageName: p.imageName,
        brand: p.brand,
        quantity: p.quantity,
        sheen: p.sheen,
        zipCode: p.zipCode,
        postedOn: p.postedOn
    };
}

export const convertToMessageAboutPaintType = (mongoPaint: Document) => {
    return {
        messageId: mongoPaint.messageId.toString(),
        paintId: mongoPaint._id.toString(),
        donorEmail: mongoPaint.donorEmail,
        recipientEmail: mongoPaint.recipientEmail,
        recipientEmailConfirmed: mongoPaint.recipientEmailConfirmed,
        messageText: mongoPaint.messageText,
        paintName: mongoPaint.name,

    };
}

export const setDonorEmailToConfirmed = async (paintId: string, isConfirmed = true) => {
    console.warn("at the top of setDonorEmailToConfirmed")
    const client = await mongoClientConnection;
    const db = client.db('paints');
    const theCorrespondingPersonWithEmailAndPaint = await getCombinedPaintAndEmail(paintId);
    if (theCorrespondingPersonWithEmailAndPaint) {
        try {
            // Set emailConfirmed on the PersonWithEmail
            const updatedPersonWithEmailResult = await db.collection('personsWithEmails').findOneAndUpdate(
                { _id: new ObjectId(theCorrespondingPersonWithEmailAndPaint.emailRef) },
                { $set: { emailConfirmed: isConfirmed } },
                { returnDocument: 'after' }
            );
            if (!updatedPersonWithEmailResult) {
                console.error(`Unable to update the PersonWithEmail record for ${paintId})`)
            }
            //set emailConfirmed on the Paint document
            const updatedPaintDocument = await db.collection('paintCans').findOneAndUpdate({ _id: new ObjectId(paintId) },
                { $set: { emailConfirmed: isConfirmed } },
                { returnDocument: 'after' })
            if (!updatedPaintDocument) {
                console.error(`Unable to update the paint document for ${paintId})`)
            }
            let zipCode: string | null = null;
            const foo = updatedPaintDocument;
            if (foo && foo.zipCode) {
                zipCode = foo.zipCode
            }


            revalidatePath('/latest-paints');
            revalidatePath('/admin')
            if (zipCode) {
                revalidatePath(`/${zipCode}`)
            }

            return (Boolean(updatedPersonWithEmailResult && updatedPaintDocument))
        } catch (err) {
            console.error(err);

        }
    }
    return false;
}

export const getBaseURL = () => {
    if (process.env.NODE_ENV === 'development') {
        return 'http://localhost:3000'
    }
    return 'scrap-paint.com';
}