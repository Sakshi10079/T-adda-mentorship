const features = [
  {
    number: "01",
    title: "Business Mentorship",
    description: [
      "2 months of one-on-one mentorship",
      "Step-by-step clothing brand launch roadmap",
      "Daily check-ins and progress guidance",
      "Expert advice on business registration, GST and trademark",
    ],
    color: "#008B8B",
  },
  {
    number: "02",
    title: "Brand Setup",
    description: [
      "Professional e-commerce website",
      "Up to 60 unique designs with colour mockups",
      "1,000 custom hang tags",
      "1,000 thank-you cards",
      "250 branded packaging units",
    ],
    color: "#C71585",
  },
  {
    number: "03",
    title: "Marketing & Growth",
    description: [
      "2 months of Meta Ads management service",
      "Social media growth strategy",
      "Guidance on audience targeting and brand positioning",
      "30-day Instagram content planner bonus",
    ],
    color: "#DAA520",
  },
  {
    number: "04",
    title: "Order Fulfilment",
    description: [
      "Lifetime access to print-on-demand fulfilment",
      "No need to maintain your own inventory",
      "Ready-to-use order processing system",
      "Support for scaling your brand with bulk orders",
    ],
    color: "#2E8B57",
  },
];

export default function ProgramOverview() {
  return (
    <section id="program" className="bg-gray-50 px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#008B8B]">
            What We Offer
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-4">
            Everything You Need to
            <span className="text-[#008B8B]"> Build Your Brand</span>
          </h2>

          <p className="text-gray-600 mt-5 text-base md:text-lg leading-relaxed">
            More than just mentorship. Get the guidance, tools, resources, and
            support required to take your clothing brand from an idea towards a
            real business.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="bg-white p-7 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <span
                className="text-4xl font-bold"
                style={{ color: feature.color }}
              >
                {feature.number}
              </span>

              <h3 className="text-xl font-bold text-[#111111] mt-6 mb-3">
                {feature.title}
              </h3>

              <ul className="mt-4 space-y-3 text-gray-600 text-sm leading-relaxed">
                {feature.description.map((point, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span
                      style={{ color: feature.color }}
                      className="font-bold"
                    >
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
