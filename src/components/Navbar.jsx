import React from 'react';

function Navbar({ searchTerm, onSearchChange }) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-black/80 via-black/40 to-transparent backdrop-blur-lg">
      <nav className="flex items-center justify-between px-4 sm:px-8 py-3 sm:py-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="h-7 w-7 sm:h-8 sm:w-8 rounded bg-red-600 shadow-lg shadow-red-500/60 flex items-center justify-center text-xs font-bold">
            MF
          </div>
          <span className="text-lg sm:text-2xl font-extrabold tracking-tight">
            <span className="text-red-600">Movie</span>
            <span className="text-white">Flix</span>
          </span>
        </div>

        <div className="flex-1 max-w-xs sm:max-w-md ml-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for movies..."
              className="w-full rounded-full bg-neutral-900/80 border border-neutral-700/60 px-4 py-1.5 sm:py-2 pl-9 text-xs sm:text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-neutral-500 text-xs sm:text-sm">
              🔍
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

