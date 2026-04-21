import { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from "uuid";
import clientPromise from '@/lib/dbAccess'
import type { NewPaint, PersonWithEmail } from '@/lib/types';
import type { Document } from 'mongodb'

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const getFormString = (fieldName: string) => String(formData.get(fieldName)) ?? '';

  const eMail = getFormString("email");
  const client = await clientPromise;
  const db = client.db('paints');
  //First, save their email
  let personWithEmail: PersonWithEmail = {
    email: eMail || '',
    secret: uuidv4(),
    emailConfirmed: false
  }

  let personWithEmailResult: Document;

  try {
    personWithEmailResult = await db.collection('personsWithEmails').insertOne(personWithEmail);
  } catch (err) {
    console.error("Unable to save a new personWithEmail");
    console.error(err)
    return NextResponse.json({ success: false, error: `${err}` });
  }

  try {
    const newPaint: NewPaint = {
      brand: getFormString("brand"),
      email: personWithEmail.email,
      emailConfirmed: false,
      emailRef: personWithEmailResult._id,
      imageName: 'blank.png',
      rgb: getFormString("rgb"),
      name: getFormString("name"),
      quantity: getFormString("quantity"),
      sheen: getFormString("sheen"),
      zipCode: getFormString("zipCode")
    }
    const result = await db.collection('paintCans').insertOne({
      ...newPaint,
      emailRef: personWithEmailResult.insertedId
    });

    return NextResponse.json({ success: true, newPaint: newPaint, result: result.insertedId.toString() })

  } catch (err) {
    return NextResponse.json({ success: false, error: `${err}` })
  }
}