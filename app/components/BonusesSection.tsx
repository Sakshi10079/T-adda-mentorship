
const bonuses = [
  {
    title: "Sales Guidance Session",
    value: "₹799",
    description:
      "An additional session focused on understanding sales and improving your approach.",
    color: "#008B8B",
  },
  {
    title: "Design & Mockup Training",
    value: "₹499",
    description:
      "Learn the basics of creating and understanding clothing designs and product mockups.",
    color: "#C71585",
  },
  {
    title: "30-Day Instagram Content Planner",
    value: "₹1,999",
    description:
      "A ready-to-use content planning resource to help organize your Instagram presence.",
    color: "#DAA520",
  },
];

export default function BonusesSection() {
  return (
    <section className="bg-white px-6 py-20 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#C71585]">
            Extra Value
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-4">
            And That&apos;s Not All.
            <span className="text-[#C71585]"> You Get Bonuses Too!</span>
          </h2>
          <p className="text-gray-600 mt-5 text-lg">
            Additional resources to support your journey beyond the core
            program deliverables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bonuses.map((bonus) => (
            <div
              key={bonus.title}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-8"
            >
              <span
                className="text-sm font-bold uppercase tracking-wider"
                style={{ color: bonus.color }}
              >
                Exclusive Bonus
              </span>
              <h3 className="text-xl font-bold text-[#111111] mt-5">
                {bonus.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-3">
                {bonus.description}
              </p>
              <div className="mt-7 pt-5 border-t border-gray-200 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Stated value
                </span>
                <span className="text-xl font-extrabold text-[#111111]">
                  {bonus.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
