const deliverables = [
  {
    quantity: "60",
    title: "Designs & Mockups",
    description:
      "Clothing designs with different colour mockups to help build your product collection.",
    color: "#008B8B",
  },
  {
    quantity: "1,000",
    title: "Custom Hang Tags",
    description:
      "Branded hang tags to give your clothing products a professional identity.",
    color: "#C71585",
  },
  {
    quantity: "1,000",
    title: "Thank-You Cards",
    description:
      "Branded inserts to create a memorable unboxing experience for customers.",
    color: "#DAA520",
  },
  {
    quantity: "250",
    title: "Packaging Units",
    description:
      "Custom packaging units to help your brand deliver a consistent experience.",
    color: "#2E8B57",
  },
  {
    quantity: "1",
    title: "E-commerce Website",
    description:
      "A professional online store to showcase your products and receive orders.",
    color: "#008B8B",
  },
  {
    quantity: "2 Months",
    title: "Meta Ads Service",
    description:
      "Marketing campaign setup and service support during the program.",
    color: "#C71585",
  },
  {
    quantity: "2 Months",
    title: "Website Maintenance",
    description:
      "Website maintenance support included for the first two months.",
    color: "#DAA520",
  },

  {
    quantity: "2 Months",
    title: "Direct Founder Mentorship",
    description:
      "Get direct guidance, mentorship and business insights from T-ADDA Founder Ankit Kumar Singh throughout the two-month program.",
    color: "#008B8B",
  },

  {
    quantity: "Lifetime",
    title: "POD Fulfilment Access",
    description:
      "Access to T-ADDA's print-on-demand fulfilment ecosystem for your brand.",
    color: "#2E8B57",
  },
];

export default function DeliverablesSection() {
  return (
    <section className="bg-[#111111] px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#DAA520]">
            Your Brand-Building Kit
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            What You Get Inside the
            <span className="text-[#008B8B]"> Program</span>
          </h2>
          <p className="text-gray-400 mt-5 text-lg leading-relaxed">
            Practical resources, professional setup and ongoing support to help
            you build your clothing brand.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {deliverables.map((item) => (
            <div
              key={item.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 transition-colors"
            >
              <p
                className="text-3xl md:text-4xl font-extrabold"
                style={{ color: item.color }}
              >
                {item.quantity}
              </p>
              <h3 className="text-white text-lg font-bold mt-4">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/919220163256?text=Hi%20T-ADDA%2C%20I%20want%20to%20know%20more%20about%20the%20Clothing%20Brand%20Launch%20Program."
            target="_blank"
            className="inline-flex bg-[#008B8B] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#006f6f] transition-colors"
          >
            Build My Clothing Brand
          </a>
        </div>
      </div>
    </section>
  );
}
