'use client'

import { Link } from "react-router-dom";
import PaintBucket from "../sharedComponents/BucketIcon"
import { useState } from "react";
const NavBar = () => {
    const [hamburgerHasBeenClicked, setHamburgerHasBeenClicked] = useState(false);
    return (<nav className="bg-white border-gray-200 dark:bg-gray-900">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
            <a href="/" className="flex items-center mr-4">
                <PaintBucket />
                <span className="ml-4 text-2xl text-emerald-600 font-semibold whitespace-nowrap dark:text-white">
                    Take this paint
                </span>
            </a>
            <button
                type="button"
                className="max-md:block items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                aria-controls="navbar-default"
                aria-expanded="false"
                onClick={(e) => setHamburgerHasBeenClicked((oldVal) => !oldVal)}
            >
                <span className="sr-only">Open main menu</span>
                <svg
                    className="w-5 h-5"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 17 14"
                >
                    <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M1 1h15M1 7h15M1 13h15"
                    />
                </svg>
            </button>
            <div
                className={`${hamburgerHasBeenClicked ? "max-md:block" : "max-md:hidden"} max-md:w-full md:w-1/2 md:flex`}
                id="navbar-default"
            >
                <ul className="flex max-md:flex-col max-md:items-stretch md:flex-row md:w-full md:justify-around font-medium ">
                    <li>
                        <Link
                            to="/"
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
                        <Link
                            to="/admin"
                            className="block py-2 mb-2 md:mb-0 pl-3 focus:bg-emerald-300 md:focus:bg-transparent md:focus:underlinepr-4 text-emerald-700 bg-emerald-100 rounded md:bg-transparent md:text-emerald-700 md:p-0 dark:text-white"
                        >
                            Admin
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>);
}

export default NavBar;