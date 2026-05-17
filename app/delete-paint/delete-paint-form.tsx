'use client'

import { useState } from 'react';
import { CircularProgress } from 'react-loader-spinner'

export type DeletePaintFormProps = {
    paintId: string;
    token: string;

}
const DeletePaintForm = ({ paintId, token }: DeletePaintFormProps) => {
    const [deleteState, setDeleteState] = useState<'pristine' | 'loading' | 'finished'>('pristine');
    debugger;
    const [errorState, setErrorState] = useState('');

    return <div>
        {
            deleteState === 'pristine' && <p>
                <button
                    className="bg-emerald-400 border-2 rounded-md p-1  hover:border-red-500"
                    onClick={async (e) => {
                        const fd = new FormData()
                        fd.append("paintID", paintId)
                        fd.append("token", token)

                        const a = await fetch("/api/paint", { method: "DELETE", body: fd })
                        setDeleteState('finished')
                        if (a.ok) {

                        } else {
                            setErrorState("Something didn't work.  Please try again.")
                        }

                    }}
                >
                    delete
                </button>
            </p>
        }
        <div className="p-4">
            <CircularProgress
                height="60"
                width="60"
                color="#666"
                ariaLabel="circular-progress-loading"
                wrapperStyle={{}}
                wrapperClass=""
                visible={deleteState === 'loading'}
                strokeWidth={2}
                animationDuration={1}
            />
        </div>
        {
            deleteState === 'finished' && <div>
                <h2>Your paint is deleted. </h2>
                <span> Thanks again for posting it. </span>
                <a
                    className="text-xl mt-4 text-emerald-900 dark:text-emerald-100 hover:underline"
                    href="/give-away">Give away some more
                </a>
            </div>
        }
        <p>{errorState}</p>
    </div>
}

export default DeletePaintForm;