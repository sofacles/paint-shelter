'use client'

import { useEffect, useState } from 'react';

const MessagePoster = ({ token, paintId }: { token: string, paintId: string }) => {
    const [hasPostedConfirmation, setHasPostedConfirmation] = useState(false);

    useEffect(() => {
        fetch('/confirm-donor-email/api', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                token, paintId
            }),
        }).then((x) => {
            if (x.status === 200) {
                setHasPostedConfirmation(true);
            }
        });
    });

    return <div>
        {!hasPostedConfirmation && <div>Please wait...</div>}

        {hasPostedConfirmation && <div>Email confirmed!  Thank you.</div>}
    </div>
}

export default MessagePoster;