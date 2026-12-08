
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../../assets/logo-original-Photoroom.png";

const Navbar = () => {

    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem('token')
    );

    const [showProfileMenu, setShowProfileMenu] = useState(false);

    // Check login status whenever authentication changes
    useEffect(() => {

        const checkAuth = () => {
            setIsLoggedIn(!!localStorage.getItem('token'));
        };

        window.addEventListener('authChange', checkAuth);
        window.addEventListener('storage', checkAuth);

        checkAuth();

        return () => {
            window.removeEventListener('authChange', checkAuth);
            window.removeEventListener('storage', checkAuth);
        };

    }, []);

    // Handle Account / Profile click
    const handleAccountClick = () => {

        if (isLoggedIn) {
            setShowProfileMenu(prev => !prev);
        } else {
            navigate('/login');
        }

    };

    // Logout functionality
    const handleLogout = () => {

        localStorage.removeItem('token');

        setIsLoggedIn(false);
        setShowProfileMenu(false);

        window.dispatchEvent(new Event('authChange'));

        navigate('/login');

    };

    return (

        <header className="w-full bg-white">

            <div className="hidden items-center justify-center bg-stone-900 py-3 sm:flex">
                <p className="text-xs font-medium flex items-center gap-2 tracking-[0.2em] text-stone-300 font-gamesans">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                        <path d="m9 10 2 2 4-4" />
                    </svg>
                    COMPLIMENTARY SHIPPING ON ORDERS OVER
                    <span className="text-[#C2500A]">$200</span>
                </p>
            </div>

            <nav className="border-b border-stone-200" aria-label="Main navigation">

                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    <div className="flex items-center gap-8 lg:w-1/3">

                        <input type="checkbox" id="lux-nav-toggle" className="peer hidden" />

                        <label
                            htmlFor="lux-nav-toggle"
                            className="inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-stone-700 transition-colors duration-200 hover:bg-stone-100 focus-within:ring-2 focus-within:ring-stone-900 lg:hidden"
                            aria-label="Toggle menu"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                            </svg>
                        </label>

                        <ul className="hidden items-center gap-7 lg:flex">

                            <li className="group relative">
                                <Link
                                    to="/"
                                    aria-current="page"
                                    className="border-b border-stone-900 flex items-center gap-1 pb-1 text-[13px] font-medium uppercase tracking-[0.12em] text-stone-600 transition-colors duration-200 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                                >
                                    Home
                                </Link>
                            </li>

                            <li className="group relative">
                                <button
                                    type="button"
                                    className="cursor-pointer flex items-center gap-1 pb-1 text-[13px] font-medium uppercase tracking-[0.12em] text-stone-600 transition-colors duration-200 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                                >
                                    Shop
                                </button>
                            </li>

                            <li>
                                <Link
                                    to="/about"
                                    className="block pb-1 text-[13px] font-medium uppercase tracking-[0.12em] text-stone-600 transition-colors duration-200 hover:text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                                >
                                    About
                                </Link>
                            </li>

                        </ul>

                    </div>

                    <Link
                        to="/"
                        className="lg:text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-md"
                    >
                        <img
                            src={logo}
                            alt="ShopConsole Logo"
                            className="w-[180px] h-auto object-contain"
                        />
                    </Link>

                    <div className="flex items-center justify-end gap-1 lg:w-1/3">

                       

                        

                         {/* Wishlist */}
                        <button
                            type="button"
                            className="rounded-md p-2.5 text-stone-700 transition-colors duration-200 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                            aria-label="Wishlist"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                            </svg>
                        </button>

                        {/* Cart */}
                        <button
                            type="button"
                            className="relative rounded-md p-2.5 text-stone-700 transition-colors duration-200 hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                            aria-label="Cart, 2 items"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
                                <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
                                <circle cx="18" cy="20" r="2" />
                                <circle cx="8" cy="20" r="2" />
                            </svg>

                            <span className="absolute right-1 top-1 flex h-4 w-4 items-center bg-[#C2500A] justify-center rounded-full text-[10px] font-medium text-white">
                                2
                            </span>
                        </button>

                        {/* Profile / Account */}
                        <div className="relative">

                            {isLoggedIn ? (

                                // Logged-in: Show Profile icon
                                <button
                                    type="button"
                                    onClick={handleAccountClick}
                                    className="rounded-md p-2.5 text-stone-700 transition-colors duration-200 hover:bg-stone-100"
                                    aria-label="Profile"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="22"
                                        height="22"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <circle cx="12" cy="8" r="5" />
                                        <path d="M20 21a8 8 0 0 0-16 0" />
                                    </svg>
                                </button>

                            ) : (

                                // Not logged-in: Show Login button
                                <button
                                    type="button"
                                    onClick={() => navigate('/login')}
                                    className="flex items-center gap-3 font-semibold bg-[#f56900] py-2 px-6 text-white rounded-lg cursor-pointer hover:bg-white border-2 border-[#f56900] hover:text-[#f56900] transition-colors duration-200"
                                >
                                    Login
                                </button>

                            )}
                            {/* Logout dropdown */}
                            {isLoggedIn && showProfileMenu && (
                                <div className="absolute right-0 top-full z-50 mt-2 w-40 rounded-md border border-stone-200 bg-white py-2 shadow-lg">

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-2 px-4 py-2 text-sm text-stone-700 transition-colors hover:bg-stone-100 hover:text-[#C2500A]"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="17"
                                            height="17"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                            <polyline points="16 17 21 12 16 7" />
                                            <line x1="21" x2="9" y1="12" y2="12" />
                                        </svg>

                                        Logout
                                    </button>

                                </div>
                            )}

                        </div>

                    </div>

                </div>

                {/* Mobile overlay */}
                <label
                    htmlFor="lux-nav-toggle"
                    className="fixed inset-0 z-30 hidden bg-stone-900/40 backdrop-blur-sm peer-checked:block lg:hidden"
                ></label>

                {/* Mobile menu */}
                <div className="pointer-events-none fixed inset-y-0 left-0 z-40 w-full max-w-xs -translate-x-full transform bg-white shadow-2xl transition-transform duration-300 ease-out peer-checked:pointer-events-auto peer-checked:translate-x-0 lg:hidden">

                    <div className="flex h-20 items-center justify-between border-b border-stone-200 px-5">

                        <span className="font-serif text-lg font-medium tracking-[0.08em] text-stone-900">
                            Tailwind Flex
                        </span>

                        <label
                            htmlFor="lux-nav-toggle"
                            className="cursor-pointer rounded-md p-2 text-stone-600 transition-colors duration-200 hover:bg-stone-100"
                            aria-label="Close menu"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </label>

                    </div>

                    <div className="border-b border-stone-200 p-4">

                        <div className="relative">

                            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
                            </svg>

                            <input
                                type="search"
                                placeholder="Search"
                                className="w-full rounded-full border border-stone-200 bg-stone-100 py-2.5 pl-9 pr-3 text-sm text-stone-700 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                            />

                        </div>

                    </div>

                    <nav className="flex flex-col p-4" aria-label="Mobile navigation">

                        <Link to="/" className="border-b border-stone-100 py-4 text-sm font-medium uppercase tracking-[0.1em] text-stone-900">
                            Home
                        </Link>

                        <Link to="/shop" className="border-b border-stone-100 py-4 text-sm font-medium uppercase tracking-[0.1em] text-stone-600 transition-colors duration-200 hover:text-stone-900">
                            Shop
                        </Link>

                        <Link to="/about" className="border-b border-stone-100 py-4 text-sm font-medium uppercase tracking-[0.1em] text-stone-600 transition-colors duration-200 hover:text-stone-900">
                            About
                        </Link>

                    </nav>

                    {/* Mobile bottom icons */}
                    <div className="mt-auto flex items-center justify-around border-t border-stone-200 p-4">

                        <button
                            type="button"
                            className="flex flex-col items-center gap-1 rounded-md p-2 text-stone-600 transition-colors duration-200 hover:text-stone-900"
                            aria-label="Wishlist"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                            </svg>
                            <span className="text-xs">Wishlist</span>
                        </button>

                        {/* Mobile Account / Profile */}
                        <div className="relative">

                            <button
                                type="button"
                                onClick={handleAccountClick}
                                className="flex flex-col items-center gap-1 rounded-md p-2 text-stone-600 transition-colors duration-200 hover:text-stone-900"
                                aria-label={isLoggedIn ? "Profile" : "Account"}
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="8" r="5" />
                                    <path d="M20 21a8 8 0 0 0-16 0" />
                                </svg>

                                <span className="text-xs">
                                    {isLoggedIn ? "Profile" : "Account"}
                                </span>
                            </button>

                            {isLoggedIn && showProfileMenu && (
                                <div className="absolute bottom-full left-1/2 z-50 mb-2 w-32 -translate-x-1/2 rounded-md border border-stone-200 bg-white py-2 shadow-lg">

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full px-3 py-2 text-sm text-stone-700 hover:bg-stone-100"
                                    >
                                        Logout
                                    </button>

                                </div>
                            )}

                        </div>

                        <button
                            type="button"
                            className="flex flex-col items-center gap-1 rounded-md p-2 text-stone-600 transition-colors duration-200 hover:text-stone-900"
                            aria-label="Cart"
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 1.99-4.706 2.57-7.234.108-.471-.272-.916-.755-.916H5.106M7.5 14.25L5.106 5.084M9.75 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm9 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                            </svg>

                            <span className="text-xs">Cart</span>
                        </button>

                    </div>

                </div>

            </nav>

        </header>

    );

};

export default Navbar;
