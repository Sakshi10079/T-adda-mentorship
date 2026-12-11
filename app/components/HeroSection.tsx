
export default function HeroSection() {
  return (
    <section id="home" className="bg-white px-6 py-12 md:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div>
          <span className="inline-block bg-[#008B8B]/10 text-[#008B8B] px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Exclusive ₹19 Introductory Session
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] leading-tight">
            From Idea to Your Own
            <span className="text-[#008B8B]"> Clothing Brand!</span>
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mt-6 max-w-xl">
            Explore Our Complete Clothing Brand Setup & Mentorship Program in a
            ₹19 Session.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#008B8B] text-white px-5 py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-[#006f6f] transition-colors shadow-md"
            >
              BOOK YOUR SESSION FOR JUST ₹19!
            </a>

            <a
              href="https://wa.me/919217798078?text=Hi%20T-ADDA%2C%20I%20want%20to%20know%20more%20about%20the%20Clothing%20Brand%20Launch%20Program."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-[#008B8B] text-[#008B8B] px-5 py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-[#008B8B]/10 transition-colors"
            >
              WhatsApp Inquiry
            </a>
          </div>

          <p className="text-[#C71585] text-sm font-semibold mt-4">
            Limited session slots available.
          </p>
        </div>

        {/* Right video placeholder */}
        <div className="w-full">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#111111] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#008B8B]/30 via-transparent to-[#C71585]/30" />

            <div className="relative text-center px-6">
              <div className="w-16 h-16 rounded-full bg-white/15 border border-white/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">▶</span>
              </div>

              <p className="text-white font-semibold text-lg">
                Video Coming Soon
              </p>

              <p className="text-gray-300 text-sm mt-2">
                Your brand journey starts here
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
