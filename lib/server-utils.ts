import { ObjectId, type Document } from 'mongodb'
import type { AdminPaintType } from "./types";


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