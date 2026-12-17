
export default function HeroSection() {
  return (
    <section id="home" className="bg-white px-6 py-12 md:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

        {/* Left content */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] leading-tight">
            From Idea to Your Own
            <span className="text-[#008B8B]"> Clothing Brand!</span>
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed mt-6 max-w-xl">
            Explore Our Complete Clothing Brand Setup & Mentorship Program.
            Connect with our team to learn more about starting your own clothing brand.
          </p>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex flex-wrap items-center gap-4 mt-8">
            <WhatsAppButton />
            <ExploreButton />
          </div>
        </div>

        {/* Right side video */}
        <div className="w-full">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#111111] shadow-2xl">
            <video
              className="w-full h-full object-cover"
              src="/video/Mentorship.mp4"
              poster="/video/mentorship-cover.jpeg"
              muted
              loop
              playsInline
              controls
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Mobile CTA Buttons */}
        <div className="flex lg:hidden flex-wrap items-center gap-4">
          <WhatsAppButton />
          <ExploreButton />
        </div>

      </div>
    </section>
  );
}

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919220163256?text=Hi%20T-ADDA%2C%20I%20want%20to%20know%20more%20about%20the%20Clothing%20Brand%20Launch%20Program."
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 bg-[#008B8B] text-white px-6 py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-[#006f6f] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
      >
        <path d="M20.52 3.48A11.85 11.85 0 0 0 12.04 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.6 5.93L.08 24l6.36-1.67a11.86 11.86 0 0 0 5.6 1.42h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.39-8.41ZM12.05 21.7a9.84 9.84 0 0 1-5.02-1.37l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.84 9.84 0 0 1-1.51-5.2c0-5.46 4.44-9.9 9.9-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c-.01 5.46-4.45 9.9-9.93 9.9Zm5.43-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
      Connect With Us on WhatsApp
    </a>
  );
}

function ExploreButton() {
  return (
    <a
      href="#program"
      className="inline-flex items-center justify-center gap-2 border border-[#008B8B] text-[#008B8B] px-6 py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-[#008B8B]/10 transition-colors"
    >
      Explore Our Program
      <span aria-hidden="true">→</span>
    </a>
  );
}
