"use client";

import Link from "next/link";

export default function Navbar() {
  const handleSearchClick = () => {
    const searchInput = document.querySelector('input[placeholder="Search pieces..."]') as HTMLInputElement;
    if (searchInput) {
      searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => searchInput.focus(), 300);
    } else {
      window.location.href = "/#catalogue";
    }
  };
  return (
    <header className="w-full bg-paper border-b border-smoke/60 sticky top-0 z-40">
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Zone: Category Links */}
        <nav className="flex-1 hidden md:flex items-center gap-[24px] text-[13px] font-regular text-carbon">
          <Link
            href="/#catalogue"
            className="hover:underline hover:decoration-carbon hover:decoration-solid hover:underline-offset-4 transition-all"
          >
            Catalogue
          </Link>
          <Link
            href="/#catalogue"
            className="hover:underline hover:decoration-carbon hover:decoration-solid hover:underline-offset-4 transition-all text-graphite hover:text-carbon"
          >
            New Arrivals
          </Link>
        </nav>

        {/* Center Zone: Wordmark */}
        <div className="flex-1 md:flex-none flex justify-start md:justify-center items-center">
          <Link
            href="/"
            className="text-[22px] md:text-[26px] font-bold text-carbon tracking-[0.5px] uppercase font-sans hover:opacity-90 transition-opacity"
          >
            EQUALS
          </Link>
        </div>

        {/* Right Zone: Search Action */}
        <div className="flex-1 flex items-center justify-end gap-[16px]">
          <button
            onClick={handleSearchClick}
            aria-label="Search Catalogue"
            className="text-carbon hover:opacity-60 transition-opacity p-[8px] flex items-center gap-2 text-[13px]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-carbon"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
