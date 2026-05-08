'use client'

import GiveAwayForm from "@/app/give-away/give-away-form"
import { RgbProvider } from "./rgb-context-provider";

function GiveAwayPaintClientContainer() {

    return (
        <RgbProvider>
            <GiveAwayForm />
        </RgbProvider>
    );
}

export default GiveAwayPaintClientContainer;