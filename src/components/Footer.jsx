import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 mt-12 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                <div className="mb-4 md:mb-0">
                    <h2 className="text-xl font-bold text-gray-900">CustZone</h2>
                    <p className="text-sm text-gray-500 mt-1">Dedicated to excellent customer support.</p>
                </div>
                <div className="flex space-x-6">
                    <span className="text-gray-400 hover:text-gray-900 cursor-pointer">Privacy Policy</span>
                    <span className="text-gray-400 hover:text-gray-900 cursor-pointer">Terms of Service</span>
                    <span className="text-gray-400 hover:text-gray-900 cursor-pointer">Contact Us</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
