'use client'

import GiveAwayForm from "@/app/give-away/give-away-form"
import { RgbProvider } from "./rgb-context-provider";

function GiveAwayPaintClientContainer() {

    return (
        <RgbProvider>
            <div className="min-h-screen">
                <GiveAwayForm />
            </div>
        </RgbProvider>
    );
}

export default GiveAwayPaintClientContainer;