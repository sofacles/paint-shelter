"use client"
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import type { PaintType } from '@/lib/types';
import GiveAwayPaint from './give-away-paint/GiveAwayPaint';
import ViewPaints from './ViewPaints';
import ThankYou from './ThankYou';
import NavBar from './NavBar';
import { ThirdColorProvider } from './give-away-paint/third-color/ThirdColorContext';
export type PaintSPAPropsType = {
    initialPaints: Array<PaintType>
}

export function PaintSPA({ initialPaints }: PaintSPAPropsType) {
    const [mounted, setMounted] = useState(false)
    useEffect(() => {
        setMounted(true)
        var serverGeneratedContent = document.getElementById("server-side-view-paints");
        if (serverGeneratedContent) {
            serverGeneratedContent.style.display = "none"
        }
    }, [])

    //This is to prevent a "document is not defined" warning in the browser while this component is being rendered on the server
    if (!mounted) return null  // server render: output nothing, let the SSR tiles show

    return (
        <BrowserRouter>
            <div>
                <NavBar />
                <Routes>
                    <Route path="/" element={<ViewPaints initialPaints={initialPaints} />} />
                    <Route path="/view-paints" element={<ViewPaints initialPaints={initialPaints} />} />
                    <Route path="/give-away" element={<ThirdColorProvider>
                        <GiveAwayPaint />
                    </ThirdColorProvider>}
                    />
                    <Route path="/thank-you" element={<ThankYou />} />

                </Routes>
            </div>

        </BrowserRouter>
    )

}

