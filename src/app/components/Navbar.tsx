'use client';
import React from 'react';
import Link from 'next/link';
import {HomeIcon, ImageIcon, VideoIcon, EnhancerIcon, RealtimeIcon, EditIcon, AssetsIcon,} from './icons'; // Import all icons from the single file

interface NavLink {
  href: string;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const navLinks: NavLink[] = [
  { href: '/', label: 'Home', icon: HomeIcon },
  { href: '/image', label: 'Image', icon: ImageIcon },
  { href: '/video', label: 'Video', icon: VideoIcon },
  { href: '/enhancer', label: 'Enhancer', icon: EnhancerIcon },
  { href: '/realtime', label: 'Realtime', icon: RealtimeIcon },
  { href: '/edit', label: 'Edit', icon: EditIcon },
  { href: '/assets', label: 'Assets', icon: AssetsIcon },
];

interface NavbarProps {
  currentPath: string;
  darkMode: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ currentPath, darkMode }) => {
    
  return (
    <>
      {/* Desktop Navigation */}
      <nav
        aria-label="Primary"
        className={`hidden lg:flex ${darkMode ? 'bg-[#202020]/80' : 'bg-stone-200/50'} sticky top-2 right-0 left-0 z-[81] mx-auto w-fit origin-center transform justify-center rounded-2xl backdrop-blur-2xl transition-[transform,opacity,scale,translate,background-color] select-none duration-[500ms] ease-[cubic-bezier(0,1,.35,1)]`}
        style={{ translate: '0px' }}
      >
        <ul className="m-0 flex list-none p-0 gap-1.5">
          {navLinks.map((link, index) => {
            const isActive = currentPath === link.href;
            const IconComponent = link.icon;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`Go to ${link.label.toLowerCase()}`}
                  className={`group relative my-1.5 block h-10 w-[3.25rem] leading-none transition-colors duration-100 ease-out
                    ${isActive ? 'text-black hover:bg-zinc-50/20 bg-white shadow-sm' : `${darkMode ? 'text-white hover:bg-[#262626] ' : 'text-black hover:bg-zinc-50/20'}`}
                    rounded-xl transition-colors ${darkMode ? 'hover:bg-[#262626]' : 'hover:bg-zinc-200'}
                    ${index === 0 ? 'ml-1.5' : ''}
                    ${index === navLinks.length - 1 ? 'mr-1.5' : ''}`}
                >
                  <IconComponent />

                  {/* Active Link Highlight */}
                  {isActive && (
                    <div className={`${darkMode ? 'bg-primary-0' : 'bg-primary-0'} absolute inset-0 z-10 rounded-xl shadow-[0_1px_4px_0px_rgba(0,0,0,0.075)] dark:shadow-none`} />
                  )}

                  {/* Tooltip */}
                  <span
                    role="tooltip"
                    className={`${darkMode ? 'bg-[#262626] text-white' : 'bg-zinc-200 text-black'} pointer-events-none absolute top-13 left-1/2 z-10 block origin-top -translate-x-1/2 scale-90 rounded-lg px-1.5 py-1 text-xs font-medium leading-none opacity-0 transition-[transform,scale,opacity] duration-75 ease-out group-hover:scale-100 group-hover:opacity-100`}
                  >
                    {link.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile/Tablet Navigation - Grid Layout */}
      <nav
        aria-label="Primary Mobile"
        className="lg:hidden"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
          {navLinks.map((link) => {
            const isActive = currentPath === link.href;
            const IconComponent = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Go to ${link.label.toLowerCase()}`}
                className={`group relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl transition-all duration-200 ease-out
                  ${isActive 
                    ? `${darkMode ? 'bg-white/10 text-white border border-white/20' : 'bg-white text-black border border-gray-200 shadow-sm'}`
                    : `${darkMode 
                        ? 'bg-gray-800/30 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-700/50' 
                        : 'bg-stone-100/50 text-gray-700 hover:bg-stone-200/70 hover:text-black border border-gray-200/50'
                      }`
                  }`}
              >
                <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 mb-1 sm:mb-2">
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                
                <span className="text-xs sm:text-sm font-medium text-center leading-tight">
                  {link.label}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <div className={`absolute top-1 right-1 w-2 h-2 rounded-full ${darkMode ? 'bg-blue-400' : 'bg-blue-500'}`} />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Tablet Horizontal Scrollable Navigation (Alternative) */}
      <nav
        aria-label="Primary Tablet"
        className="hidden lg:hidden overflow-x-auto scrollbar-hide"
      >
        <div className="flex space-x-2 min-w-max px-1">
          {navLinks.map((link) => {
            const isActive = currentPath === link.href;
            const IconComponent = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Go to ${link.label.toLowerCase()}`}
                className={`group relative flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all duration-200 ease-out whitespace-nowrap
                  ${isActive 
                    ? `${darkMode ? 'bg-white/10 text-white border border-white/20' : 'bg-white text-black border border-gray-200 shadow-sm'}`
                    : `${darkMode 
                        ? 'bg-gray-800/30 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-700/50' 
                        : 'bg-stone-100/50 text-gray-700 hover:bg-stone-200/70 hover:text-black border border-gray-200/50'
                      }`
                  }`}
              >
                <IconComponent className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium">
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navbar;