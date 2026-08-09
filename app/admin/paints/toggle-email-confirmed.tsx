'use client';

import {useTransition} from 'react';

import {updateEmailConfirmedOnPaint} from '@/app/admin/paints/actions';

const ToggleEmailConfirmed = ({ paintId, emailConfirmed }: { paintId: string, emailConfirmed: boolean }) => {
    const [isPending, startTransition] = useTransition();

    return ( !isPending ?   <input
                    className="ml-2"
                    type="checkbox"
                    defaultChecked={emailConfirmed}
                    onChange={async (e) => {
                        const newEmailConfirmed = e.target.checked;
                        await updateEmailConfirmedOnPaint(paintId, newEmailConfirmed);
                    }}
                /> : <span>Updating</span>
    )
}

export default ToggleEmailConfirmed;