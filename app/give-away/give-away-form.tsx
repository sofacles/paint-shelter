'use client'

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import { Inputs } from "@/lib/types";
import LabeledInput from "@/app/client/labeled-input";
import {
    DEFAULT_PAINTS,
    DEFAULT_QUANTITIES,
    DEFAULT_SHEENS,
} from "@/lib/constants";
import ValidatedSelectOtherInput from "@/app/give-away/select-other-input/validated-select-other-input";

import ValidatedStep1 from "@/app/client/validated-step-1";
import { NewPaint } from "@/lib/types";
import { WizardProvider } from "./wizard-context";
import { OppositeHexColor } from "./color-picker/opposite-color";
import { RgbContext } from "@/app/give-away/rgb-context-provider";

function GiveAwayPaint() {
    const router = useRouter();
    const [step1Completed, setStep1Completed] = useState(false);
    const { state } = useContext(RgbContext);
    const { isDefault, selectedHexValue } = state;
    const methods = useForm<Inputs>({ mode: "all" });
    const { getValues, handleSubmit } = methods;

    const onSubmit: SubmitHandler<Inputs> = async (data: Inputs) => {
        const {
            email,
            oneOf,
            name,
            brand,
            quantity,
            sheen,
            zipCode
        } = data;
        const theNewPaint: NewPaint = {
            brand,
            emailRef: "",
            email,
            emailConfirmed: false,
            imageName: '',
            name,
            rgb: (oneOf.rgb) || "no rgb",
            quantity,
            sheen,
            zipCode
        }
        const fd = new FormData();
        fd.append("brand", brand)
        fd.append("name", name);
        fd.append("email", email)
        fd.append("quantity", quantity)
        fd.append("email", email)
        fd.append("sheen", sheen)
        fd.append("zipCode", zipCode)
        fd.append("rgb", theNewPaint.rgb)
        if (oneOf.uploadPhoto?.data) {
            fd.append("uploadPhoto", oneOf.uploadPhoto.data);
        }

        const response = await fetch("/api/paint", {
            method: "POST",
            body: fd
        });
        if (response.ok) {
            router.push("/thank-you");
        }
    };

    let selectedColorStyle = {
        color: "#" + getValues("oneOf.rgb"),
        display: getValues("oneOf.rgb") ? "flex" : "none",
    };

    return (
        <WizardProvider>
            <div className="bg-emerald-50 dark:bg-emerald-700 rounded-md mt-8 sm:mx-auto sm:w-full sm:max-w-md md:max-w-lg lg:max-w-3xl">
                <div className="py-8 px-6 shadow rounded-lg sm:px-10 pb-24">
                    <FormProvider {...methods}>
                        <form
                            className="space-y-6 mb-0"
                            name="give-away-paint"
                            data-testid="give-away-paint-form"
                            encType="multipart/form-data"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <h1 className="text-lg font-semibold text-emerald-800 dark:text-emerald-100">
                                Give away paint
                            </h1>

                            <section className={`space-y-6 mb-0 ${step1Completed ? "hidden" : ""}`}>
                                <ValidatedStep1 onDone={() => setStep1Completed(true)} />
                            </section>

                            <section
                                className={`space-y-6 mb-0 ${step1Completed ? "" : "hidden"}`}
                            >
                                <div className="w-full pr-16 text-right">
                                    <a
                                        href="#"
                                        className="p-1 text-sm t underline text-emerald-500 hover:no-underline hover:bg-emerald-100"
                                        onClick={() => {
                                            setStep1Completed(false);
                                        }}
                                    >
                                        edit step 1
                                    </a>
                                </div>

                                {getValues("oneOf.uploadPhoto.data")?.name && (
                                    <div className="flex flex-row justify-center">
                                        <img
                                            src={getValues("oneOf.uploadPhoto.preview")}
                                            width="200px"
                                            height="200px"
                                        />
                                    </div>
                                )}

                                {!isDefault && <div className="flex flex-col items-center flex-1">
                                    <div id="color-swatch" className="border h-10 rounded-md w-[200px]" style={{ background: `#${selectedHexValue}` }}></div>
                                    <div className="flex w-40 py-1 justify-around">
                                        <label className="py-1 px-2" htmlFor="color-swatch">{`#${selectedHexValue}`}</label>
                                    </div>
                                </div>

                                }

                                <h2>Step 2: about your paint</h2>
                                <LabeledInput id="name" label="Color name" />
                                <ValidatedSelectOtherInput
                                    id="brand"
                                    initialValues={DEFAULT_PAINTS}
                                />
                                <ValidatedSelectOtherInput
                                    id="quantity"
                                    initialValues={DEFAULT_QUANTITIES}
                                />

                                <LabeledInput id="email" inputType="email" label="Email" />
                                <LabeledInput
                                    id="confirmEmail"
                                    inputType="email"
                                    label="Confirm email"
                                />

                                <ValidatedSelectOtherInput
                                    id="sheen"
                                    initialValues={DEFAULT_SHEENS}
                                />

                                <LabeledInput id="zipCode" label="Zip code" />

                                <div className="sm:flex sm:flex-wrap sm:justify-end">
                                    <input
                                        className="bg-emerald-300 hover:bg-emerald-100 border-2 active:bg-amber-400
                                        border-emerald-800 p-2 rounded-md dark:text-emerald-900"
                                        type="submit"
                                        value="save"
                                        id="save"
                                    />
                                </div>
                            </section>
                        </form>
                    </FormProvider>
                </div>
            </div>
        </WizardProvider>
    );
}

export default GiveAwayPaint;
