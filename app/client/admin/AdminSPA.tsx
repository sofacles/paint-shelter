'use client'

import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Admin from "./Admin";
import ActivePaints from '@/app/client/admin/ActivePaints';
import type { AdminPaintType } from '@/lib/types';

type AdminSpaProps = {
    initialPaints: Array<AdminPaintType>
}
const AdminSpa = (props: AdminSpaProps) => {

    const { initialPaints } = props;
    const [mounted, setMounted] = useState(false)
    useEffect(() => {
        setMounted(true)
        var serverGeneratedContent = document.getElementById("admin-layout");
        if (serverGeneratedContent) {
            serverGeneratedContent.style.display = "none"
        }
    }, [])

    //This is to prevent a "document is not defined" warning in the browser while this component is being rendered on the server
    if (!mounted) return null  // server render: output nothing, let the SSR tiles show


    return (<BrowserRouter>
        <div>
            <h3>Inside adminSpa</h3>
            <nav className="flex">
                <Link className="text-blue-600 mr-2 hover:underline" to="/admin/paints">
                    Paints
                </Link>
                <Link
                    className="text-blue-600 mr-2 hover:underline"
                    to="/admin/messages"
                >
                    Messages
                </Link>
                <Link
                    className="text-blue-600 mr-2 hover:underline"
                    to="/admin/persons-with-emails"
                >
                    PWEs
                </Link>
            </nav>
            <Routes>
                <Route path="/admin" element={<ActivePaints paints={initialPaints} />} />
            </Routes>
        </div>
    </BrowserRouter>)

}

export default AdminSpa;