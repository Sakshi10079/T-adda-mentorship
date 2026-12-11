
const faqs = [
  {
    question: "How long is the mentorship program?",
    answer:
      "The program runs for two months and covers business guidance, brand setup, marketing support and fulfilment preparation.",
  },
  {
    question: "Do I need to have a clothing brand already?",
    answer:
      "No. The program is designed for people who want to start a clothing brand, including those who are at the idea stage.",
  },
  {
    question: "Will I get my own website?",
    answer:
      "Yes. The program includes an e-commerce website along with two months of website maintenance support.",
  },
  {
    question: "Are designs and branding materials included?",
    answer:
      "The listed deliverables include 60 designs with colour mockups, 1,000 hang tags, 1,000 thank-you cards and 250 packaging units.",
  },
  {
    question: "Is Meta Ads support included?",
    answer:
      "The program includes two months of Meta Ads service. Confirm the advertising budget and whether it is separate from the service fee before enrollment.",
  },
  {
    question: "What happens after the two months?",
    answer:
      "The program includes lifetime access to T-ADDA's POD fulfilment service. Website maintenance and Meta Ads service are listed for two months. Ask the team about any ongoing service charges or support arrangements.",
  },
  {
    question: "Will I be guaranteed sales?",
    answer:
      "The program provides guidance and support to help you work towards launching and growing your brand. Sales depend on factors such as your products, pricing, market, customer demand and marketing execution.",
  },
  {
    question: "How can I enroll?",
    answer:
      "Use the Apply Now button or contact the T-ADDA team directly at 9217798078 or 9220163256 to discuss the program and enrollment process.",
  },
];

export default function FAQSection() {
  return (
    <section className="bg-white px-6 py-20 md:py-28">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold tracking-widest uppercase text-[#008B8B]">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111111] mt-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 mt-5">
            Here are some things you might want to know before getting started.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border border-gray-200 rounded-xl p-5 md:p-6 open:border-[#008B8B]/40"
            >
              <summary className="cursor-pointer list-none flex justify-between items-center gap-4 font-semibold text-[#111111]">
                {faq.question}
                <span className="text-[#008B8B] text-xl transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="text-gray-600 text-sm leading-relaxed mt-4 pr-6">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
