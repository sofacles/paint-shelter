export type PersonWithEmail = {
    email: string;
    secret: string, // AKA slug.  When a user replies to the automatic PostPaint email, the URL will need to have the secret in it.
    emailConfirmed: boolean;
}

export type PaintType = {
    _id: string;
    emailConfirmed: boolean;
    emailRef: string;
    rgb: string;
    name: string;
    imageName: string;
    brand: string;
    quantity: string;
    sheen: string;
    zipCode: string;
    postedOn: Date;
};

// For inserts — no _id (Mongo generates it), postedOn gets set at insert time
export type NewPaint = Omit<PaintType, '_id' | 'postedOn'> & {
    postedOn?: Date;
    email: string;
};

export type AdminPaintType = PaintType & {
    email: string,
    token: string //using this for the admin delete paint endpoint.  I might end up putting it on paint... but it's actually on PersonWithEmail, so...
}

export type MessageAboutPaintType = {
    paintId: string;
    donorEmail: string;
    messageId: string;
    recipientEmail: string;
    recipientEmailConfirmed: boolean;
    messageText: string;
    paintName: string;
    zipCode?: string;
}

export type PaintTileProps = {
    paint: PaintType;
};

export interface RGB {
    r: number;
    g: number;
    b: number;
}

export type UploadPhotoType = { preview: string; data: File | null };

export type Inputs = {
    brand: string;
    confirmEmail: string;
    name: string;
    sheen: string;
    email: string;
    quantity: string;
    oneOf: {
        rgb: string;
        uploadPhoto: UploadPhotoType;
    };
    zipCode: string;
};

export type MessageToDonorFields = {
    confirmEmail: string;
    email: string;
    text: string;
};

export type ALLOWED_IDS_FOR_SELECT = "brand" | "quantity" | "sheen";

export type ZipCodeFieldsType = { milesFrom: number; zipCode: string };

export type ZipCodeType = {
    zip: string,
    lat: number,
    lng: number;
}

export type Action = {
    type: string;
    cargo: string | number | boolean | undefined;
}
// export type OnZipCodeChangeReturnType = {
//   milesFrom: number;
//   zipCode: string;
//   zipCodeError: string;
// };
