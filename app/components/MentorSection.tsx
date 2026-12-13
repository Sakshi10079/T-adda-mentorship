
import Image from "next/image";

export default function MentorSection() {
  return (
    <section id="about" className="bg-gray-50 px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Mentor Image */}
        <div className="relative w-full max-w-md mx-auto">
          {/* Background accent */}
          <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-[#008B8B]/10" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl border-4 border-white">
            <Image
              src="/Mentor.jpeg"
              alt="Ankit Kumar Singh - Founder of T-ADDA"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-cover object-center"
            />
          </div>

          {/* Experience Badge */}
          <div className="absolute -bottom-5 -right-3 md:-right-5 bg-white rounded-xl shadow-lg px-5 py-4 border border-gray-100">
            <p className="text-2xl font-extrabold text-[#008B8B]">
              4+ Years
            </p>
            <p className="text-xs text-gray-500 font-medium">
              Industry Experience
            </p>
          </div>
        </div>

        {/* Mentor Details */}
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
            Building a clothing brand becomes easier when you have the right
            guidance and understand how the industry works. Learn from Ankit
            Kumar Singh, founder of T-ADDA, and get practical insights into
            building, setting up and growing your own clothing brand.
          </p>

          <p className="text-gray-600 leading-relaxed mt-4">
            With over four years of industry experience and a claimed track
            record of mentoring 1,100+ brands, the focus is on helping you make
            informed decisions at every stage of your brand-building journey.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <p className="text-2xl font-extrabold text-[#C71585]">
                1,100+
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Brands Mentored
              </p>
            </div>

            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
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
