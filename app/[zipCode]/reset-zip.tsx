'use client'

import { useEffect, useState } from "react";
import UseZipCode from '@/app/use-zip-code'
import { CircularProgress } from 'react-loader-spinner'

const ResetZip = () => {
    const [hasReset, setHasReset] = useState(false)
    const { resetZipCode } = UseZipCode();

    useEffect(() => {
        resetZipCode()
        setHasReset(true)
    }, []);


    return <div>
        {
            hasReset && <p>
                <a className="text-xl mt-4 text-emerald-900 dark:text-emerald-100 hover:underline" href="/latest-paints">Try a different zip code</a>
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
                visible={!hasReset}
                strokeWidth={2}
                animationDuration={1}
            />
        </div>

    </div>
}

export default ResetZip;