'use client'

import { useEffect, useState } from 'react'

const UseZipCode = () => {
    const [zipCode, setZipCodeInternal] = useState<string>();
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const zipCodeCookie = document.cookie
            .split(";")
            .find((x) => x.includes("zipCode") && x.split("=")[1].length === 5);
        const existingZipCode = zipCodeCookie?.split("=")[1];
        if (existingZipCode) {
            setZipCodeInternal(existingZipCode);
        }
        setIsLoading(false);
    }, []);

    const setZipCode = (zip: string) => {
        document.cookie = `zipCode=${zip}`;
        setZipCodeInternal(zip)
    }
    return { isLoading, zipCode, setZipCode }
};

export default UseZipCode;
