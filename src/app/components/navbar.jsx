
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Insights", href: "/insight" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
const pathname = usePathname();
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#141B28] text-white border-b border-[#B29463]">
      <nav className="mx-auto flex min-h-[70px] max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8 lg:px-24 ">
        {/* Logo */}
        <Link href="#home" className="shrink-0">
          <Image
            src="/Logo.png"
            alt="Acolyte"
            width={100}
            height={55}
            priority
            className="h-auto w-[76px] sm:w-[90px]"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 md:flex lg:gap-7">
          {navLinks.map((link, index) => (
            <div key={link.name} className="flex items-center gap-5 lg:gap-7">
              <Link
                href={link.href}
               className={`text-sm transition-all duration-300 hover:text-[#CAAE7C] ${
  pathname === link.href
    ? "border-b border-[#CAAE7C] pb-2 text-[#CAAE7C]"
    : "border-b border-transparent pb-2 text-white"
}`}
              >
                {link.name}
              </Link>

              {/* {index !== navLinks.length - 1 && (
                <span className="text-xs text-white/70">·</span>
              )} */}
            </div>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/form"
            className="rounded border border-[#CAAE7C] px-4 py-2 text-sm transition hover:bg-[#CAAE7C] hover:text-[#111827]"
          >
            Take an Analytics
          </Link>

          <Link
            href="/login"
            className="rounded bg-[#CAAE7C] px-4 py-2 text-sm font-medium text-[#141B28] transition hover:bg-[#e0c58d]"
          >
            Login
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded border border-white/20 md:hidden"
        >
          <span className="text-2xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="absolute left-0 top-full w-full border-t border-white/10 bg-[#111827] px-5 py-5 shadow-xl md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-white transition hover:text-[#d1ad69]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/form"
              onClick={() => setMenuOpen(false)}
              className="rounded border border-[#c9a45d] px-4 py-2.5 text-center text-sm"
            >
              Take an Analytics
            </Link>

            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded bg-[#d1ad69] px-4 py-2.5 text-center text-sm font-medium text-[#111827]"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
