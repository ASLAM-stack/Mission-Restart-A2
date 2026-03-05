import React from 'react';

const Navbar = () => {
    return (
        <nav className="bg-white px-4 sm:px-6 lg:px-8 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex-shrink-0">
                    <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">CS — Ticket System</h1>
                </div>
                <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-700">
                    <a href="#" className="hover:text-black">Home</a>
                    <a href="#" className="hover:text-black">FAQ</a>
                    <a href="#" className="hover:text-black">Changelog</a>
                    <a href="#" className="hover:text-black">Blog</a>
                    <a href="#" className="hover:text-black">Download</a>
                    <a href="#" className="hover:text-black">Contact</a>
                </div>
                <div>
                    <button className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-5 py-2.5 rounded-md text-sm font-medium flex items-center transition-colors">
                        <span className="mr-1.5">+</span> New Ticket
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
