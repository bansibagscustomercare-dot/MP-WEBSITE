// Shared FAQ content. Each FAQ shown on a page is also sent as FAQPage schema.
import { SITE } from "./site";

export const faqJsonLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const homeFaqs = [
  {
    q: "Does MP Brand sell the complete concrete mixer machine?",
    a: "Yes. We sell the complete cement concrete mixer machine, in manual and engine operated models, as well as its spare parts. For export we can dismantle the machine and send it with all the parts required.",
  },
  {
    q: "What parts does MP Brand make for concrete mixers?",
    a: "We make drums, yokes, drum caps, ring gears (Miller and Sayaji 85 teeth), bevel gears, pinion and drum shafts, clutch cones, bearing pedestals, pulleys, rollers, brake parts, chain wheels, brackets and moulds.",
  },
  {
    q: "Where is MP Brand located?",
    a: `Our factory is at ${SITE.addressFull}, India. MP Brand is a brand of Metro Engineering.`,
  },
  {
    q: "Does MP Brand supply across India and export?",
    a: "Yes. We supply mixer makers, dealers and contractors across India, and export concrete mixer parts to Africa and the Middle East.",
  },
  {
    q: "What material are the parts made of?",
    a: "Cast iron as standard. We also make parts in mild steel (MS) or other materials as the customer requires.",
  },
  {
    q: "How can I get a quote?",
    a: `Send the part name, tooth count or a sample photo on WhatsApp at ${SITE.phonePrimary} or email ${SITE.email}.`,
  },
];

export const exportFaqs = [
  {
    q: "Can you export the complete concrete mixer machine?",
    a: "Yes. For export we can dismantle the machine and send it with all the parts required to assemble it again at your site.",
  },
  {
    q: "Is MP Brand an exporter of concrete mixer parts from India?",
    a: "Yes. MP Brand exports concrete mixer spare parts from Ahmedabad, India to Africa and the Middle East, and also supplies customers across India.",
  },
  {
    q: "Which regions do you export to?",
    a: "We export to Africa and the Middle East. Contact us with your country and we will confirm shipping to your port.",
  },
  {
    q: "Do you hold an Importer-Exporter Code (IEC)?",
    a: "Yes. We are GST and IEC registered. We share the certificates on request.",
  },
  {
    q: "Can you make a part from a sample or drawing?",
    a: "Yes. Send a sample, a drawing or clear photos with the key dimensions and tooth count, and we will make the part to match.",
  },
  {
    q: "What materials do you use?",
    a: "Cast iron as standard. Mild steel (MS) and other materials are available as the customer requires.",
  },
  {
    q: "How do I request a quote for export?",
    a: `Message us on WhatsApp at ${SITE.phonePrimary} or email ${SITE.email} with the part name, quantity, country and a photo or drawing.`,
  },
  {
    q: "Do you ship by container?",
    a: "Yes. We load and dispatch parts by container from Ahmedabad.",
  },
];
