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

    const resetZipCode = () => {
        document.cookie = "zipCode=; max-age=0; path=/";

    }
    return { isLoading, resetZipCode, setZipCode, zipCode, }
};

export default UseZipCode;
