
const journey = [
  {
    month: "PHASE 01",
    title: "Build Your Foundation",
    duration: "Start with the right strategy",
    points: [
      "Understand the clothing business model",
      "Choose your niche and target audience",
      "Plan your brand identity and positioning",
      "Create your business launch roadmap",
    ],
    color: "#008B8B",
  },
  {
    month: "PHASE 02",
    title: "Build Your Brand",
    duration: "Create your brand presence",
    points: [
      "Set up your e-commerce website",
      "Get designs and product mockups",
      "Prepare hang tags and thank-you cards",
      "Set up your packaging and fulfilment",
    ],
    color: "#C71585",
  },
  {
    month: "PHASE 03",
    title: "Prepare to Market",
    duration: "Get ready to reach customers",
    points: [
      "Understand Meta Ads and campaign strategy",
      "Plan your social media presence",
      "Prepare your brand's marketing creatives",
      "Learn how to reach your target audience",
    ],
    color: "#DAA520",
  },
  {
    month: "PHASE 04",
    title: "Launch & Grow",
    duration: "Put your brand into action",
    points: [
      "Work towards launching your store",
      "Get guidance on marketing decisions",
      "Understand order and fulfilment workflows",
      "Get ongoing guidance as you take your next steps",
    ],
    color: "#2E8B57",
  },
];

export default function JourneySection() {
  return (
    <section id="how-it-works" className="bg-white px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#008B8B]">
            Your Roadmap
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-4">
            From an Idea to a
            <span className="text-[#008B8B]"> Brand Ready to Launch</span>
          </h2>
          <p className="text-gray-600 mt-5 text-lg leading-relaxed">
            A structured two-month journey covering the essential stages
            of building and preparing your clothing brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {journey.map((phase, index) => (
            <div
              key={phase.month}
              className="relative bg-gray-50 rounded-2xl p-8 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-sm font-bold tracking-widest"
                  style={{ color: phase.color }}
                >
                  {phase.month}
                </span>
                <span className="text-sm text-gray-400 font-medium">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#111111]">
                {phase.title}
              </h3>
              <p className="text-gray-500 mt-2">{phase.duration}</p>

              <ul className="mt-6 space-y-3">
                {phase.points.map((point) => (
                  <li key={point} className="flex gap-3 text-gray-600 text-sm">
                    <span
                      className="font-bold"
                      style={{ color: phase.color }}
                    >
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          The roadmap is customized to your brand and progress. Activities
          may overlap throughout the two-month mentorship.
        </p>
      </div>
    </section>
  );
}
