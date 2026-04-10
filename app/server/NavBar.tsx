'use client'

import { Link } from "react-router-dom";
const NavBar = () => {
    return (<div
        className="w-full md:block  md:w-auto"
        id="navbar-default"
    >
        <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
                <Link
                    to="/"
                    onClick={(e) => alert("hey man")}
                    className="block py-2 mb-2 md:mb-0 pl-3 focus:bg-emerald-300 md:focus:bg-transparent md:focus:underline pr-4 text-emerald-700 bg-emerald-100 rounded md:bg-transparent md:text-emerald-700 md:p-0 dark:text-white"
                    aria-current="page"
                >
                    Home
                </Link>
            </li>

            <li>
                <Link
                    className="block py-2 mb-2 md:mb-0 pl-3 focus:bg-emerald-300 md:focus:bg-transparent md:focus:underline pr-4 text-emerald-700 bg-emerald-100 rounded md:bg-transparent md:text-emerald-700 md:p-0 dark:text-white"
                    to="/view-paints"
                >
                    View paints
                </Link>
            </li>
            <li>
                <Link
                    to="/give-away"
                    className="block py-2 mb-2 md:mb-0 pl-3 focus:bg-emerald-300 md:focus:bg-transparent md:focus:underline pr-4 text-emerald-700 bg-emerald-100 rounded md:bg-transparent md:text-emerald-700 md:p-0 dark:text-white"
                >
                    Give away
                </Link>
            </li>
            <li>
                <a
                    href="/admin"
                    className="block py-2 mb-2 md:mb-0 pl-3 focus:bg-emerald-300 md:focus:bg-transparent md:focus:underlinepr-4 text-emerald-700 bg-emerald-100 rounded md:bg-transparent md:text-emerald-700 md:p-0 dark:text-white"
                >
                    Admin
                </a>
            </li>
        </ul>
    </div>);
}

export default NavBar;