'use server'

import { v4 as uuidv4 } from "uuid";
import clientPromise from '@/lib/dbAccess'
import type { NewPaint, PersonWithEmail } from '@/lib/types';
import type { Document } from 'mongodb'


export async function addNewPaint(newPaint: NewPaint) {
    const client = await clientPromise;
    const db = client.db('paints');

    //First, save their email
    let personWithEmail: PersonWithEmail = {
        email: newPaint.email,
        secret: uuidv4(),
        emailConfirmed: false
    }

    let personWithEmailResult: Document;

    try {
        personWithEmailResult = await db.collection('personsWithEmails').insertOne(personWithEmail);
    } catch (err) {
        console.error("Unable to save a new personWithEmail");
        console.error(err)
        return { success: false, error: `${err}` }
    }


    try {
        const result = await db.collection('paintCans').insertOne({
            ...newPaint,
            emailRef: personWithEmailResult.insertedId
        });
        return { success: true, newPaint, result: result.insertedId }
    } catch (err) {
        return { success: false, error: `${err}` }
    }



}