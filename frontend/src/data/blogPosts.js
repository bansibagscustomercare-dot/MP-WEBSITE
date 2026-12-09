// Blog / buyer guides. Each post opens with a direct answer (used for AEO and as the meta description).
// Only general, safe facts and facts from the catalogue. Edit here to change articles.
import { SITE } from "./site";

const WA = SITE.phonePrimary;

export const blogPosts = [
  {
    slug: "how-to-order-concrete-mixer-spare-part",
    title: "How to order a concrete mixer spare part from a sample or drawing",
    date: "2026-12-05",
    category: "Ordering",
    link: { to: "/products", label: "Browse all parts" },
    answer:
      "To order a concrete mixer spare part, send the part name, the machine model, the quantity and a clear photo or drawing. If you have the old part, send its key dimensions: outer diameter, bore size, and tooth count for gears. MP Brand then confirms the part and material and sends a quote.",
    blocks: [
      { t: "h2", x: "What to send us" },
      { t: "ol", x: [
        "Photograph the part from the front and the side, with a ruler or tape beside it.",
        "Note the machine make and model, for example a Miller or Sayaji type mixer.",
        "Measure the outer diameter, bore and width. For gears, count the teeth.",
        `Send these on WhatsApp (${WA}) or by email to ${SITE.email}, with your quantity and country.`,
      ] },
      { t: "h2", x: "Why a sample or drawing matters" },
      { t: "p", x: "Mixer parts from different makers look alike but differ in tooth count, bore size and bolt layout. A sample or drawing removes the guesswork, so the new part fits the first time." },
      { t: "h2", x: "Material" },
      { t: "p", x: "We make parts in cast iron as standard. If your part needs mild steel (MS) or another material, tell us when you send the enquiry." },
    ],
    faqs: [
      { q: "Can you make a part if I only have a photo?", a: "Yes, a clear photo with the key dimensions and tooth count is usually enough to start. A sample or drawing is best." },
      { q: "Do you accept small orders?", a: "Yes. Send the part name and quantity and we will reply with a quote." },
    ],
  },
  {
    slug: "how-to-identify-mixer-ring-gear",
    title: "How to identify a ring gear for a concrete mixer: teeth, size and fit",
    date: "2026-12-05",
    category: "Gears",
    link: { to: "/products?category=gears", label: "View ring gears" },
    answer:
      "To identify a mixer ring gear, count its teeth and note the mixer type. Miller and Sayaji type rings from MP Brand have 85 teeth. Also measure the outer diameter and the bolt-hole layout so the new ring fits your drum.",
    blocks: [
      { t: "h2", x: "Four checks" },
      { t: "ol", x: [
        "Count the teeth around the full ring.",
        "Measure the outer diameter and the inner diameter.",
        "Note the number and spacing of bolt holes.",
        "Send the numbers with a photo and we will confirm the match.",
      ] },
      { t: "h2", x: "Ring and pinion work as a pair" },
      { t: "p", x: "The ring gear on the drum is turned by a pinion. If you replace the ring, check the pinion or pinion shaft at the same time, for example a 12T or 10 teeth pinion shaft, because a worn pinion damages a new ring quickly." },
    ],
    faqs: [
      { q: "How many teeth does a Miller or Sayaji ring have?", a: "The Miller and Sayaji rings we make have 85 teeth." },
      { q: "Do you also make the pinion shaft?", a: "Yes. We make 12T and 10 teeth pinion shafts." },
    ],
  },
  {
    slug: "cast-iron-vs-mild-steel-for-mixer-parts",
    title: "Cast iron or mild steel for concrete mixer parts: which is better?",
    date: "2026-12-05",
    category: "Materials",
    link: { to: "/products", label: "Browse all parts" },
    answer:
      "Cast iron is the usual choice for mixer drums, gears and pedestals because it can be cast into complex shapes. Mild steel suits parts that are fabricated or that need to bend or take shock. MP Brand makes parts in cast iron as standard and in mild steel or other materials as the customer requires.",
    blocks: [
      { t: "h2", x: "Where each fits" },
      { t: "ul", x: [
        "Cast iron: cast shapes such as drums, yokes, pedestals, pulleys and large gears.",
        "Mild steel: fabricated parts such as fabricated yokes, levers and brackets.",
      ] },
      { t: "h2", x: "If you are not sure" },
      { t: "p", x: "Send the old part, or tell us how the part is used, and we will suggest the material. The final choice is yours, and we make the part in the material you ask for." },
    ],
    faqs: [
      { q: "Do you make parts in mild steel?", a: "Yes, as the customer requires. Cast iron is our standard material." },
      { q: "Is a fabricated part the same as a cast part?", a: "No. A fabricated part is built up from steel sections, while a cast part is poured into a mould. We make both kinds." },
    ],
  },
  {
    slug: "when-to-replace-mixer-ring-gear-and-pinion",
    title: "Signs your concrete mixer ring gear or pinion needs replacing",
    date: "2026-12-05",
    category: "Maintenance",
    link: { to: "/products?category=gears", label: "View gears" },
    answer:
      "Replace a mixer ring gear or pinion when the teeth look worn thin, chipped or pointed, when the drum turns with noise or jerks, or when the gears slip. Replace the ring and pinion as a pair, since a worn pinion damages a new ring quickly.",
    blocks: [
      { t: "h2", x: "Quick checks" },
      { t: "ol", x: [
        "Look for chipped, cracked or hooked teeth.",
        "Listen for grinding or knocking when the drum turns.",
        "Check for play between the pinion and the ring.",
        "Order the matching pinion shaft with the ring.",
      ] },
      { t: "p", x: "If you are unsure, send photos of the teeth and the machine model and we will tell you what to order." },
    ],
    faqs: [
      { q: "Should I replace only the ring gear?", a: "Check the pinion too. A worn pinion wears a new ring quickly, so they are best replaced together." },
    ],
  },
  {
    slug: "import-concrete-mixer-parts-from-india",
    title: "How to import concrete mixer parts from India: a guide for Africa and Middle East buyers",
    date: "2026-12-05",
    category: "Export",
    link: { to: "/export", label: "Export page" },
    answer:
      "To import concrete mixer parts from India, choose a manufacturer with a valid Importer-Exporter Code (IEC), confirm the part list and material, agree the shipping terms, and ship by container to your port. MP Brand exports from Ahmedabad to Africa and the Middle East and is GST and IEC registered.",
    blocks: [
      { t: "h2", x: "Steps" },
      { t: "ol", x: [
        "Send the part list with photos or drawings.",
        "Confirm material, quantity and the quote.",
        "Agree shipping terms and your destination port.",
        "Parts are made, packed and loaded in a container.",
        "Clear the goods at your port with the documents supplied.",
      ] },
      { t: "h2", x: "What to look for in a supplier" },
      { t: "ul", x: [
        "A valid IEC and GST registration.",
        "Real photos and videos of the factory and container loading.",
        "Willingness to make parts from your sample or drawing.",
      ] },
    ],
    faqs: [
      { q: "Which regions does MP Brand export to?", a: "Africa and the Middle East." },
      { q: "Can I see how parts are dispatched?", a: "Yes. The Export page has videos of container loading at our Ahmedabad unit." },
    ],
  },
  {
    slug: "concrete-mixer-drum-parts-explained",
    title: "Concrete mixer drum parts explained: drum, yoke, cap and shaft",
    date: "2026-12-05",
    category: "Parts guide",
    link: { to: "/products?category=drums", label: "View drums and yokes" },
    answer:
      "A concrete mixer drum assembly has four main parts: the drum (the bowl that mixes), the yoke (the support that holds the drum), the drum cap (which closes the drum end) and the drum shaft (which carries the load). A ring gear on the drum is turned by a pinion to rotate it. MP Brand makes all of these parts.",
    blocks: [
      { t: "h2", x: "What we make" },
      { t: "ul", x: [
        "Drum: cast iron Miller drums, including a new model.",
        "Yoke: cast or fabricated.",
        "Drum cap: bearing type and heavy type.",
        "Drum shaft and pinion shafts: 12T and 10T pinion shafts available.",
      ] },
    ],
    faqs: [
      { q: "What does the yoke do?", a: "It supports the drum on its shaft and bearings." },
    ],
  },
  {
    slug: "buy-concrete-mixer-spare-parts-in-india",
    title: "Where to buy concrete mixer spare parts in India: a guide for dealers and contractors",
    date: "2026-12-05",
    category: "India",
    link: { to: "/contact", label: "Contact us" },
    answer:
      "Buy concrete mixer spare parts in India directly from a manufacturer when you need matching fit, repeat supply and a part made to your sample. MP Brand, based in Ahmedabad, makes 65+ mixer parts and supplies mixer makers, dealers and contractors across India.",
    blocks: [
      { t: "h2", x: "Why buy from the manufacturer" },
      { t: "ul", x: [
        "The part is made to your sample or drawing, so it fits.",
        "One supplier for drums, gears, shafts, pedestals and pulleys.",
        "Repeat orders match the first batch.",
      ] },
      { t: "h2", x: "How to order" },
      { t: "p", x: `Send the part name, quantity and a photo on WhatsApp at ${WA}, or email ${SITE.email}. We are at ${SITE.addressFull}.` },
    ],
    faqs: [
      { q: "Do you supply outside Gujarat?", a: "Yes. We supply across India." },
      { q: "Can dealers order in bulk?", a: "Yes. Send the part list and quantities for a quote." },
    ],
  },
];

export const getPost = (slug) => blogPosts.find((p) => p.slug === slug);
