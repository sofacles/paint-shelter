'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ZipCodeFieldsType } from "@/lib/types"
import { FormProvider, useForm } from "react-hook-form"
import { ErrorMessage } from "@hookform/error-message"
import UseZipCode from './use-zip-code'

const ZipCode = () => {
    const { isLoading, zipCode, setZipCode } = UseZipCode();
    const router = useRouter();
    const methods = useForm<ZipCodeFieldsType>({ mode: "all" });
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = methods;

    const onSubmit = async (data: ZipCodeFieldsType) => {
        const { zipCode } = data;
        setZipCode(zipCode)
        router.push(`/${zipCode}`)
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)}>
                {!isLoading && zipCode?.length !== 5 &&
                    <h3 className="text-2xl">All paints</h3>
                }
                <div className="items-center flex mt-4 max-h-12">
                    {isLoading && <div className="h-[32px]"></div>}
                    {zipCode?.length === 5 && !isLoading && <h3 className="text-2xl">Available paints near {zipCode} <button
                        className="text-sm hover:underline"
                        onClick={(e) => setZipCode('')}>edit</button></h3>}
                    {zipCode?.length !== 5 && !isLoading && <>
                        <label htmlFor="milesFrom" className="mr-2 text-xl">
                            Near zip code:
                        </label>

                        <input
                            type="text"
                            className="rounded-md w-18 bg-emerald-50 autofill:shadow-[inset_0_0_0px_1000px_#ecfdf5]
                            dark:text-gray-900"
                            {...register("zipCode", {
                                required: "enter zip code",
                                validate: (r) => /^\d{5}$/.test(r) || "enter 5 digits",
                                value: zipCode,
                            })}
                        />
                        <input
                            className="bg-emerald-50 border ml-1 p-2 rounded-md hover:bg-emerald-100
                        text-gray-900"
                            type="submit"
                            value="OK"
                        />
                    </>}
                </div>

                <p className="mt-0 mb-4 pt-0 text-red-400 ml-10  text-sm">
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
