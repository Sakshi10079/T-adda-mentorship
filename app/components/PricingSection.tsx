const priceItems = [
  { name: "2-Month Mentorship", price: "₹40,000" },
  { name: "E-commerce Website", price: "₹20,000" },
  { name: "2-Month Meta Ads Service", price: "₹36,000" },
  { name: "60 Designs & Mockups", price: "₹10,000" },
  { name: "1,000 Custom Hang Tags", price: "₹4,000" },
  { name: "1,000 Thank-You Cards", price: "₹6,000" },
  { name: "250 Packaging Units", price: "₹3,500" },
  { name: "POD Dropshipping Access", price: "₹1,799" },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-[#111111] px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#DAA520]">
            Your Investment
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            Everything You Need.
            <span className="text-[#008B8B]"> One Complete Program.</span>
          </h2>
          <p className="text-gray-400 mt-5 text-lg">
            Instead of figuring out every part of the business separately, get
            your brand-building ecosystem under one program.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 md:p-10">
          <div className="text-center border-b border-gray-100 pb-7 mb-6">
            <p className="text-sm font-semibold text-[#008B8B] uppercase tracking-widest">
              Clothing Brand Launch Program
            </p>
            <h3 className="text-2xl font-bold text-[#111111] mt-3">
              What&apos;s Included
            </h3>
          </div>

          <div className="space-y-4">
            {priceItems.map((item) => (
              <div
                key={item.name}
                className="flex justify-between items-center gap-4 text-sm md:text-base"
              >
                <span className="text-gray-600">{item.name}</span>
                <span className="font-semibold text-[#111111] whitespace-nowrap">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-dashed border-gray-300 space-y-3">
            <div className="flex justify-between text-gray-500">
              <span>Combined stated value</span>
              <span className="line-through">₹1,21,299</span>
            </div>
            <div className="flex justify-between text-[#C71585] font-semibold">
              <span>Program discount</span>
              <span>− ₹21,299</span>
            </div>
          </div>

          <div className="mt-7 bg-[#008B8B]/10 rounded-2xl p-6 text-center">
            <p className="text-sm text-gray-600 font-medium">
              Your Program Investment
            </p>
            <p className="text-4xl md:text-5xl font-extrabold text-[#008B8B] mt-2">
              ₹1,00,000
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Confirm applicable taxes and payment terms with the T-ADDA team.
            </p>
          </div>

          <a
            href="https://wa.me/919220163256?text=Hi%20T-ADDA%2C%20I%20want%20to%20know%20more%20about%20the%20Clothing%20Brand%20Launch%20Program."
            target="_blank"
            className="block text-center bg-[#111111] text-white rounded-xl py-4 px-6 font-bold mt-7 hover:bg-[#008B8B] transition-colors"
          >
            Apply for the Program
          </a>

          <p className="text-center text-xs text-gray-400 mt-4">
            Program inclusions and service terms will be shared before
            enrollment.
          </p>
        </div>
      </div>
    </section>
  );
}
