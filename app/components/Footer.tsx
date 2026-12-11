
const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "Program", href: "#program" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "About Us", href: "#about" },
  { name: "Pricing", href: "#pricing" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white px-6 pt-14 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-wide">
              T<span className="text-[#008B8B]">-</span>ADDA
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mt-4 max-w-sm">
              Helping aspiring entrepreneurs take their first steps
              towards building a clothing brand through mentorship,
              infrastructure and fulfilment support.
            </p>
            <a
              href="https://www.t-adda.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[#008B8B] text-sm font-semibold mt-5 hover:text-[#DAA520]"
            >
              www.t-adda.com
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-lg">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-[#008B8B] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg">Get in Touch</h3>
            <div className="mt-5 space-y-4 text-sm text-gray-400">
              <p>
                Phone:{" "}
                <a href="tel:9217798078" className="hover:text-white">
                  9217798078
                </a>
                {" / "}
                <a href="tel:9220163256" className="hover:text-white">
                  9220163256
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:contact@t-adda.com"
                  className="hover:text-white"
                >
                  contact@t-adda.com
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://www.t-adda.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  t-adda.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-7 text-xs text-gray-500">
          <p>
           © 2026 T-ADDA. All rights reserved.
          </p>
          <p>Built to help you build your brand.</p>
        </div>
      </div>
    </footer>
  );
}
