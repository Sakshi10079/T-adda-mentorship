
const reasons = [
  {
    number: "01",
    title: "One Connected Ecosystem",
    description:
      "Mentorship, website, designs, branding, marketing and fulfilment support in one place.",
    color: "#008B8B",
  },
  {
    number: "02",
    title: "Practical Business Guidance",
    description:
      "Get guidance based on real business workflows rather than relying only on theory.",
    color: "#C71585",
  },
  {
    number: "03",
    title: "Ready POD Infrastructure",
    description:
      "Get access to a print-on-demand fulfilment system so you can focus on building your brand.",
    color: "#DAA520",
  },
  {
    number: "04",
    title: "Support Beyond the Sessions",
    description:
      "Get daily check-ins, progress guidance and access to a network of relevant experts.",
    color: "#2E8B57",
  },
];

export default function WhyTaddaSection() {
  return (
    <section className="bg-gray-50 px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#008B8B]">
            The T-ADDA Difference
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-4">
            You&apos;re Not Just Buying a Course.
            <span className="text-[#008B8B]"> You&apos;re Building a Business.</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mt-5">
            Starting a clothing brand involves many moving parts. T-ADDA
            brings essential services and practical guidance together
            to help you navigate the process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.number}
              className="bg-white rounded-2xl p-8 border border-gray-100 flex gap-6"
            >
              <span
                className="text-3xl font-extrabold shrink-0"
                style={{ color: reason.color }}
              >
                {reason.number}
              </span>
              <div>
                <h3 className="text-xl font-bold text-[#111111]">
                  {reason.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mt-3 text-sm">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#111111] p-8 md:p-10 text-center">
          <p className="text-[#DAA520] text-sm uppercase tracking-widest font-semibold">
            Your Brand. Your Vision. Our Guidance.
          </p>
          <h3 className="text-2xl md:text-3xl text-white font-bold mt-4">
            Take the first step towards building your clothing brand.
          </h3>
        </div>
      </div>
    </section>
  );
}
