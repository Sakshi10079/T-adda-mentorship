
export default function MentorSection() {
  return (
    <section id="about" className="bg-gray-50 px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Mentor image placeholder */}
        <div className="relative">
          <div className="aspect-[4/5] max-w-md mx-auto rounded-3xl bg-gradient-to-br from-[#008B8B] via-[#111111] to-[#C71585] flex items-center justify-center overflow-hidden">
            <div className="text-center text-white p-8">
              <div className="w-24 h-24 rounded-full border-2 border-white/50 mx-auto flex items-center justify-center text-3xl">
                AK
              </div>
              <p className="mt-5 font-semibold text-xl">
                Mentor Photograph
              </p>
              <p className="text-white/70 text-sm mt-2">
                Add your mentor&apos;s photo here
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-2 md:right-6 bg-white shadow-xl rounded-2xl p-5">
            <p className="text-3xl font-extrabold text-[#008B8B]">4+</p>
            <p className="text-xs text-gray-500 font-medium">
              Years of Industry Experience
            </p>
          </div>
        </div>

        {/* Mentor details */}
        <div className="lg:pl-8 mt-8 lg:mt-0">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#008B8B]">
            Learn From Experience
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-4 leading-tight">
            Meet Your Mentor
          </h2>

          <h3 className="text-2xl font-bold text-[#008B8B] mt-6">
            Ankit Kumar Singh
          </h3>
          <p className="text-gray-500 font-medium mt-1">
            Founder, T-ADDA
          </p>

          <p className="text-gray-600 leading-relaxed mt-6">
            Building a clothing brand becomes easier when you have the
            right guidance and understand how the industry works.
            Learn from Ankit Kumar Singh, founder of T-ADDA, and get
            practical insights into building, setting up and growing
            your own clothing brand.
          </p>

          <p className="text-gray-600 leading-relaxed mt-4">
            With over four years of industry experience and a claimed
            track record of mentoring 1,100+ brands, the focus is on
            helping you make informed decisions at every stage of
            your brand-building journey.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <p className="text-2xl font-extrabold text-[#C71585]">
                1,100+
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Brands Mentored
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <p className="text-2xl font-extrabold text-[#DAA520]">
                4+ Years
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Industry Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
