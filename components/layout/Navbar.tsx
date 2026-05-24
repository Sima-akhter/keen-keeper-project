'use client';

import Link from 'next/link';
import { Home, Clock, BarChart3, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full border-b border-zinc-100 bg-white text-black py-3 px-6 ">
      <div className="max-w-full mx-auto px-10 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-1 text-3xl group">
          <span className="text-xl font-bold tracking-tight text-black">Keen</span>
          <span className="text-xl font-medium tracking-tight text-[#244939] dark:text-emerald-500">
            Keeper
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 bg-[#244939] text-white px-4 py-2 rounded-xs text-sm font-medium transition-opacity hover:opacity-90 shadow-sm"
          >
            <Home size={18} />
            Home
          </Link>

          <Link
            href="/timeline"
            className="flex items-center gap-2 text-zinc-500 hover:text-zinc-800 transition-colors text-sm font-medium dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            <Clock size={18} />
            Timeline
          </Link>

          <Link
            href="/stats"
            className="flex items-center gap-2 text-zinc-500 hover:text-zinc-800 transition-colors text-sm font-medium dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            <BarChart3 size={18} />
            Stats
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="sm:hidden text-zinc-600 p-1" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="sm:hidden pt-4 pb-2 border-t border-zinc-50 mt-3 flex flex-col gap-4 animate-in fade-in slide-in-from-top-1">
          <Link href="/" className="flex items-center gap-3 px-2 py-2 text-[#244939] font-semibold">
            <Home size={20} /> Home
          </Link>
          <Link href="/timeline" className="flex items-center gap-3 px-2 py-2 text-zinc-500">
            <Clock size={20} /> Timeline
          </Link>
          <Link href="/stats" className="flex items-center gap-3 px-2 py-2 text-zinc-500">
            <BarChart3 size={20} /> Stats
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
