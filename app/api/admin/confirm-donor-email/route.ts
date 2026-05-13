import { NextRequest, NextResponse } from "next/server";
import { setDonorEmailToConfirmed } from '@/lib/server-utils'


export async function POST(request: NextRequest) {
    let result = false;
    const { paintId, emailConfirmed } = await request.json();
    if (paintId) {
        result = await (setDonorEmailToConfirmed(paintId, emailConfirmed));
    }
    return NextResponse.json({ success: result })
}


