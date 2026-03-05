import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#0b0b0b] text-white py-16 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

                    <div className="col-span-1 md:col-span-4 pr-6">
                        <h2 className="text-[22px] font-bold tracking-tight mb-5">CS — Ticket System</h2>
                        <p className="text-gray-400 text-[13px] leading-6">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                        </p>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-lg font-medium mb-6">Company</h3>
                        <ul className="space-y-4 text-[14px] text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact Saled</a></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-lg font-medium mb-6">Services</h3>
                        <ul className="space-y-4 text-[14px] text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Products & Services</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Customer Stories</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Download Apps</a></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-lg font-medium mb-6">Information</h3>
                        <ul className="space-y-4 text-[14px] text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Join Us</a></li>
                        </ul>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-lg font-medium mb-6">Social Links</h3>
                        <ul className="space-y-4 text-[14px] text-gray-400">
                            <li className="flex items-center">
                                <span className="bg-gray-800 rounded-full w-5 h-5 flex items-center justify-center mr-2 text-[10px] text-white">X</span>
                                <a href="#" className="hover:text-white transition-colors">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center">
                                <span className="bg-gray-800 rounded-full w-5 h-5 flex items-center justify-center mr-2 text-[10px] text-white">in</span>
                                <a href="#" className="hover:text-white transition-colors">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center">
                                <span className="bg-gray-800 rounded-full w-5 h-5 flex items-center justify-center mr-2 text-[10px] text-white">f</span>
                                <a href="#" className="hover:text-white transition-colors">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center">
                                <span className="bg-gray-800 rounded-full w-5 h-5 flex items-center justify-center mr-2 text-[10px] text-white">@</span>
                                <a href="#" className="hover:text-white transition-colors">support@cst.com</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-16 pt-8 text-center text-[13px] text-gray-400">
                    <p>© 2025 CS — Ticket System. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
