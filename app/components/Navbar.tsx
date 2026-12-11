import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Program", href: "#program" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "About Us", href: "#about" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center">
          <Image
            src="/t-adda_logo.jpeg"
            alt="T-ADDA Logo"
            width={200}
            height={100}
            priority
            className="h-20 w-auto object-contain"
          />
        </a>

        {/* Navigation links */}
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

        {/* CTA */}
        <a
          href="#apply"
          className="bg-[#008B8B] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-[#006f6f] transition-colors"
        >
          Get Started
        </a>
      </nav>
    </header>
  );
}
