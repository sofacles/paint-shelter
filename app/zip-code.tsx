'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ZipCodeFieldsType } from "@/lib/types"
import { FormProvider, useForm } from "react-hook-form"
import { ErrorMessage } from "@hookform/error-message"


const ZipCode = () => {

    const [zipCode, setZipCode] = useState<string>();
    useEffect(() => {
        const zipCodeCookie = document.cookie
            .split(";")
            .find((x) => x.includes("zipCode") && x.split("=")[1].length === 5);
        const existingZipCode = zipCodeCookie?.split("=")[1];
        if (existingZipCode) {
            setZipCode(existingZipCode);
            router.push(`/${existingZipCode}`)
        }

    }, []);

    const router = useRouter();
    const methods = useForm<ZipCodeFieldsType>({ mode: "all" });
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = methods;

    const onSubmit = async (data: ZipCodeFieldsType) => {
        const { zipCode } = data;
        document.cookie = `zipCode=${zipCode}`;
        router.push(`/${zipCode}`)
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)}>
                {zipCode?.length !== 5 &&
                    <h3 className="text-2xl">All paints</h3>
                }
                <div className="items-center flex mt-4 max-h-12">
                    {zipCode?.length === 5 && <h3 className="text-2xl">Available paints near {zipCode}</h3>}
                    {zipCode?.length !== 5 && <>
                        <label htmlFor="milesFrom" className="mr-2 text-lg">
                            Near zip code:
                        </label>

                        <input
                            type="text"
                            className="rounded-md w-18"
                            {...register("zipCode", {
                                required: "enter zip code",
                                validate: (r) => /^\d{5}$/.test(r) || "enter 5 digits",
                                value: zipCode,
                            })}
                        />
                        <input
                            className="bg-emerald-400 border ml-1 rounded-md hover:bg-emerald-100"
                            type="submit"
                            value="OK"
                        />
                    </>}
                </div>

                <p className="mt-0 mb-4 pt-0 text-red-400 ml-10  text-sm">
                    <ErrorMessage
                        errors={errors}
                        name="milesFrom"
                        render={({ message }) => (
                            <span className="mr-6 md:mr-16">{message}</span>
                        )}
                    />
                    <ErrorMessage
                        errors={errors}
                        name="zipCode"
                        render={({ message }) => <span>{message}</span>}
                    />
                </p>
            </form>
        </FormProvider>
    );
};

export default ZipCode;
