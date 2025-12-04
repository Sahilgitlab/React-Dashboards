import React from 'react';
import { FiSearch, FiBell, FiMenu } from 'react-icons/fi';

const Topbar = ({ toggleSidebar, title }) => {
    return (
        <header className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30 px-4 lg:px-8 flex items-center justify-between">
            <div className="flex items-center">
                <button
                    onClick={toggleSidebar}
                    className="mr-4 text-slate-400 hover:text-white lg:hidden"
                >
                    <FiMenu size={24} />
                </button>
                <h1 className="text-xl font-semibold text-slate-100">{title}</h1>
            </div>

            <div className="flex items-center space-x-4">
                <div className="hidden md:flex items-center relative">
                    <FiSearch className="absolute left-3 text-slate-500 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-slate-800 border-none rounded-full py-1.5 pl-10 pr-4 text-sm text-slate-200 focus:ring-2 focus:ring-indigo-500 w-64"
                    />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800">
                    <FiBell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900"></span>
                </button>
            </div>
        </header>
    );
};

export default Topbar;
