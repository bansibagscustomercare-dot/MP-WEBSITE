import React from "react";

// Visible FAQ list (native <details>, no JS). Pair with faqJsonLd() in the page's SEO jsonLd.
const Faq = ({ faqs, id = "faq" }) => (
  <div className="border-t border-hairline" data-testid={id}>
    {faqs.map((f) => (
      <details key={f.q} className="group border-b border-hairline">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 md:py-5 text-[17px] md:text-[19px] font-bold text-black">
          <span>{f.q}</span>
          <span aria-hidden="true" className="text-[#C04028] text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
        </summary>
        <p className="pb-5 pr-8 text-[16px] leading-relaxed text-[#3A3F45]">{f.a}</p>
      </details>
    ))}
  </div>
);

export default Faq;
