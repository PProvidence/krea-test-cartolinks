'use client';
import React, { useState } from 'react';
import { ChevronDown, ImagePlus as ImagePlusIcon, Headset, Menu, X } from 'lucide-react';
import { SunIcon, MoonIcon } from './icons';
import { BsBellFill } from 'react-icons/bs';
import Navbar from './Navbar';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, setDarkMode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`border-b w-full transition-colors duration-300 ${darkMode ? 'border-gray-800 bg-gray-900/50' : 'border-gray-200 bg-white/50'} backdrop-blur-sm sticky top-0 z-50`}>
      <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Left side - Logo and Dropdown */}
          <div className='flex items-center justify-between space-x-3 sm:space-x-6'>
            {/* Logo */}
            <div className='lg:mr-3 xl:mr-6'>
              <svg 
                aria-label="Krea Logo" 
                width="22" 
                height="22" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                xmlns="http://www.w3.org/2000/svg" 
                className="svelte-qzh0aw"
              >
                <path d="M8.34 1.266c1.766-.124 3.324 1.105 3.551 2.802.216 1.612-.887 3.171-2.545 3.536-.415.092-.877.066-1.317.122a4.63 4.63 0 0 0-2.748 1.34l-.008.004-.01-.001-.006-.005-.003-.009q0-.009.005-.016a.04.04 0 0 0 .007-.022 438 438 0 0 1-.01-4.541c.003-1.68 1.33-3.086 3.085-3.21" className="svelte-qzh0aw"></path>
                <path d="M8.526 15.305c-2.247-.018-3.858-2.23-3.076-4.3a3.31 3.31 0 0 1 2.757-2.11c.384-.04.845-.03 1.215-.098 1.9-.353 3.368-1.806 3.665-3.657.066-.41.031-.9.128-1.335.449-2.016 2.759-3.147 4.699-2.236 1.011.476 1.69 1.374 1.857 2.447q.051.33.034.818c-.22 5.842-5.21 10.519-11.279 10.47m2.831.93a.04.04 0 0 1-.021-.02l-.001-.006.002-.006q0-.003.003-.004l.006-.003q3.458-.792 5.992-3.185.045-.042.083.007c.27.357.554.74.78 1.106a10.6 10.6 0 0 1 1.585 4.89q.037.53.023.819c-.084 1.705-1.51 3.08-3.31 3.09-1.592.01-2.992-1.077-3.294-2.597-.072-.36-.05-.858-.11-1.238q-.282-1.755-1.715-2.84zm-3.369 6.64c-1.353-.235-2.441-1.286-2.684-2.593a5 5 0 0 1-.05-.817V15.14q0-.021.016-.007c.884.786 1.814 1.266 3.028 1.346l.326.01c1.581.051 2.92 1.087 3.229 2.592.457 2.225-1.557 4.195-3.865 3.793" className="svelte-qzh0aw" data-label="path.svelte-qzh0aw"></path>
              </svg>
            </div>
            
            {/* Dropdown - Hidden on mobile */}
            <div className="hidden sm:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-radial-[at_30%_35%] from-pink-300 via-purple-200 to-sky-400 to-90%"></div>
              </div>
              <div className="hidden md:flex space-x-1">
                <button className={`cursor-pointer px-2 sm:px-3 lg:px-2 xl:px-3 backdrop-blur-sm py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${darkMode ? 'bg-gray-800/50 text-white' : 'bg-stone-200/45 text-gray-900'}`}>
                  businessmodel/default
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 inline-block ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Center - Navbar (Hidden on mobile) */}
          <div className="hidden lg:block">
            <Navbar currentPath="/" darkMode={darkMode} />
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Desktop actions - Hidden on mobile */}
            <div className="hidden sm:flex items-center space-x-2">
              <span className={`text-xs font-medium hover:font-semibold flex items-center justify-center gap-1 cursor-pointer p-1.5 sm:p-2 backdrop-blur-sm rounded-xl transition-colors ${darkMode ? 'bg-gray-800/50 text-white hover:bg-gray-700/50' : 'bg-stone-200/45 text-gray-900 hover:bg-gray-300/50'}`}>
                <ImagePlusIcon className='h-3 w-3 sm:h-4 sm:w-4' />
                <span className="hidden md:inline">Gallery</span>
              </span>
              <span className={`text-xs font-medium hover:font-semibold flex items-center justify-center gap-1 cursor-pointer p-1.5 sm:p-2 backdrop-blur-sm rounded-xl transition-colors ${darkMode ? 'bg-gray-800/50 text-white hover:bg-gray-700/50' : 'bg-stone-200/45 text-gray-900 hover:bg-gray-300/50'}`}>
                <Headset className='h-3 w-3 sm:h-4 sm:w-4' />
                <span className="hidden md:inline">Support</span>
              </span>
            </div>

            {/* Notification bell */}
            <span className={`p-1.5 sm:p-2 font-medium hover:font-semibold backdrop-blur-sm rounded-xl opacity-60 hover:opacity-100 cursor-pointer transition-opacity ${darkMode ? 'bg-gray-800/50 text-white hover:bg-gray-700/50' : 'bg-stone-200/45 text-gray-900 hover:bg-gray-300/50'}`}>
              <BsBellFill className="w-3 h-3 sm:w-4 sm:h-4" />
            </span>

            {/* Dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`cursor-pointer font-medium hover:font-semibold p-1.5 sm:p-2 backdrop-blur-sm rounded-xl transition-colors ${darkMode ? 'bg-gray-800/50 text-white hover:bg-gray-700/50' : 'bg-stone-200/45 text-gray-900 hover:bg-gray-300/50'}`}
            >
              {darkMode ? <MoonIcon className="w-3 h-3 sm:w-4 sm:h-4" /> : <SunIcon className="w-3 h-3 sm:w-4 sm:h-4" />}
            </button>

            {/* User avatar */}
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-radial-[at_30%_35%] from-pink-400 from-25% via-sky-300 to-purple-200 to-65% rounded-full"></div>

            {/* Mobile menu button */}
            <button
              onClick={toggleMobileMenu}
              className={`lg:hidden p-1.5 sm:p-2 font-medium backdrop-blur-sm rounded-xl transition-colors ${darkMode ? 'bg-gray-800/50 text-white hover:bg-gray-700/50' : 'bg-stone-200/45 text-gray-900 hover:bg-gray-300/50'}`}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden mt-4 pb-4 border-t transition-all duration-300 ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            {/* Mobile dropdown */}
            <div className="sm:hidden flex items-center space-x-2 mt-4 mb-4">
              <div className="w-4 h-4 rounded-full bg-radial-[at_30%_35%] from-pink-300 via-purple-200 to-sky-400 to-90%"></div>
              <button className={`cursor-pointer px-3 backdrop-blur-sm py-1.5 rounded-lg text-sm font-medium transition-colors ${darkMode ? 'bg-gray-800/50 text-white' : 'bg-stone-200/45 text-gray-900'}`}>
                businessmodel/default
                <ChevronDown className="w-4 h-4 inline-block ml-1" />
              </button>
            </div>

            {/* Mobile navigation */}
            <div className="mb-4">
              <Navbar currentPath="/" darkMode={darkMode} />
            </div>

            {/* Mobile actions */}
            <div className="sm:hidden flex flex-col space-y-2">
              <span className={`text-sm font-medium hover:font-semibold flex items-center justify-start gap-2 cursor-pointer p-3 backdrop-blur-sm rounded-xl transition-colors ${darkMode ? 'bg-gray-800/50 text-white hover:bg-gray-700/50' : 'bg-stone-200/45 text-gray-900 hover:bg-gray-300/50'}`}>
                <ImagePlusIcon className='h-4 w-4' />
                Gallery
              </span>
              <span className={`text-sm font-medium hover:font-semibold flex items-center justify-start gap-2 cursor-pointer p-3 backdrop-blur-sm rounded-xl transition-colors ${darkMode ? 'bg-gray-800/50 text-white hover:bg-gray-700/50' : 'bg-stone-200/45 text-gray-900 hover:bg-gray-300/50'}`}>
                <Headset className='h-4 w-4' />
                Support
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;