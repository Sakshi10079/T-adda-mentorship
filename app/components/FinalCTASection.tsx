
export default function FinalCTASection() {
  return (
    <section id="apply" className="px-6 py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-[#111111] px-7 py-16 md:px-16 text-center">
          <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-[#008B8B]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-[#C71585]/20 blur-3xl" />

          <div className="relative max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-[#DAA520]">
              Your Journey Starts Here
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-5 leading-tight">
              Stop Waiting for the Perfect Time.
              <span className="text-[#008B8B]">
                {" "}Start Building Your Brand.
              </span>
            </h2>

            <p className="text-gray-300 text-base md:text-lg leading-relaxed mt-6">
              You have the idea. Now get the guidance, resources and
              ecosystem to take the next step towards building your
              own clothing brand.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">
              <a
                href="tel:9217798078"
                className="bg-[#008B8B] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#006f6f] transition-colors"
              >
                Call Us to Get Started
              </a>

              <a
                href="https://wa.me/919217798078?text=Hi%20T-ADDA%2C%20I%20am%20interested%20in%20the%20Clothing%20Brand%20Launch%20Program."
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors"
              >
                Enquire on WhatsApp
              </a>
            </div>

            <p className="text-gray-400 text-sm mt-7">
              Two months of structured mentorship and brand-building support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
