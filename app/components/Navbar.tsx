"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Program", href: "#program" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "About Us", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center shrink-0">
          <Image
            src="/t-adda_logo.jpeg"
            alt="T-ADDA Logo"
            width={200}
            height={100}
            priority
            className="h-14 sm:h-16 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#111111] hover:text-[#008B8B] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="https://wa.me/919220163256?text=Hi%20T-ADDA%2C%20I%20am%20interested%20in%20the%20Clothing%20Brand%20Launch%20Program."
          target="_blank"
          className="hidden md:inline-flex bg-[#008B8B] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-[#006f6f] transition-colors"
        >
          Get Started
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 rounded-lg border border-gray-200"
        >
          <span
            className={`w-5 h-0.5 bg-[#111111] transition-transform ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-[#111111] transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-[#111111] transition-transform ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Navigation Dropdown */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg">
          <div className="flex flex-col px-6 py-4 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#111111] hover:text-[#008B8B] border-b border-gray-100 last:border-0"
              >
                {link.name}
              </a>
            ))}

            <a
              href="https://wa.me/919220163256?text=Hi%20T-ADDA%2C%20I%20am%20interested%20in%20the%20Clothing%20Brand%20Launch%20Program."
              onClick={() => setMenuOpen(false)}
              className="mt-3 bg-[#008B8B] text-white text-center px-5 py-3 rounded-lg text-sm font-semibold hover:bg-[#006f6f] transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
