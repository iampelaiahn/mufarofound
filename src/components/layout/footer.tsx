"use client";

import { useState, useEffect } from 'react';

const Footer = () => {
    const [currentYear, setCurrentYear] = useState('');

    useEffect(() => {
        setCurrentYear(new Date().getFullYear().toString());
    }, []);

    return (
        <footer className="bg-gray-800 text-white">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm text-gray-400">
                    &copy; {currentYear} Mufaro Association. All rights reserved.
                </p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#home" className="text-gray-400 hover:text-white transition duration-150">Home</a>
                    <a href="#mission" className="text-gray-400 hover:text-white transition duration-150">Mission</a>
                    <a href="#services" className="text-gray-400 hover:text-white transition duration-150">Services</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
