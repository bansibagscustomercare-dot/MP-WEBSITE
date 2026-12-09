import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, MessageCircle, Phone } from "lucide-react";
import SEO from "../components/SEO";
import ProductCard from "../components/ProductCard";
import Faq from "../components/Faq";
import { faqJsonLd } from "../data/faqs";
import InquiryModal from "../components/InquiryModal";
import NotFound from "./NotFound";
import { getProductBySlug, getRelatedProducts, categoryLabel } from "../data/products";
import { SITE, whatsappChatURL } from "../data/site";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [inquiry, setInquiry] = useState(null);
  const related = useMemo(() => (product ? getRelatedProducts(product, 4) : []), [product]);

  if (!product) return <NotFound />;

  const cat = categoryLabel(product.category);
  const path = `/products/${product.slug}`;
  const url = `${SITE.domain}${path}`;
  const image = product.image
    ? (product.image.startsWith("http") ? product.image : `${SITE.domain}${product.image}`)
    : `${SITE.domain}/logo.png`;
  const isMachine = product.category === "machines";
  const waText = isMachine
    ? `Hi MP Brand! I would like a quote for ${product.name}. Please share details and price.`
    : `Hi MP Brand! I am interested in ${product.name}. Please share details and price.`;
  const waUrl = whatsappChatURL(waText);
  const tel = `tel:${SITE.phonePrimary.replace(/\s+/g, "")}`;
  const tel2 = `tel:${SITE.phoneSecondary.replace(/\s+/g, "")}`;
  const sku = `MP-${String(product.id).padStart(3, "0")}`;

  const machineFaqs = [
    { q: `What is ${product.name}?`, a: `${product.detail} It is made by ${SITE.name} in Ahmedabad.` },
    { q: `How do I get a quote for ${product.name}?`, a: `Message ${SITE.phonePrimary} on WhatsApp or email ${SITE.email}. Send your city or country and the quantity you need.` },
    { q: `Do you supply ${product.name} in India and for export?`, a: "Yes. We supply across India and export to Africa and the Middle East." },
  ];
  const faqs = product.faqs || (isMachine ? machineFaqs : [
    { q: `What is ${product.name}?`, a: `${product.detail} It is made by ${SITE.name} in Ahmedabad for concrete mixer machines.` },
    { q: `What material is the ${product.name} made of?`, a: "Cast iron as standard. We can also make it in mild steel (MS) or another material as you require." },
    { q: `Can you make ${product.name} from a sample or drawing?`, a: "Yes. Send a sample, drawing or clear photos with the key dimensions and tooth count, and we will make the part to match." },
    { q: `Do you supply ${product.name} in India and for export?`, a: `Yes. We supply across India and export to Africa and the Middle East. Message ${SITE.phonePrimary} on WhatsApp or email ${SITE.email} for a quote.` },
  ]);

  const orgRef = { "@type": "Organization", name: SITE.name, url: SITE.domain };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: `${product.detail}${product.note ? " " + product.note : ""} Manufactured by ${SITE.name}, Ahmedabad, India.`,
      sku,
      mpn: sku,
      category: isMachine ? "Complete machines" : `Concrete mixer machine parts > ${cat}`,
      image: [image],
      url,
      brand: { "@type": "Brand", name: SITE.name },
      manufacturer: orgRef,
      ...(product.specs ? { additionalProperty: product.specs.map((x) => ({ "@type": "PropertyValue", name: x.label, value: x.value })) } : {}),
      ...(isMachine ? {} : { material: "Cast iron (mild steel or other material on request)" }),
      // No price is published, so no "offers" block (prices are on request).
    },
    faqJsonLd(faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.domain}/` },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.domain}/products` },
        { "@type": "ListItem", position: 3, name: cat, item: `${SITE.domain}/products?category=${product.category}` },
        { "@type": "ListItem", position: 4, name: product.name, item: url },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={isMachine ? `${product.name} | ${SITE.name}, Ahmedabad` : `${product.name} | Concrete Mixer Part | ${SITE.name}`}
        description={product.seoDesc || `${product.name}: ${product.detail} Made in cast iron by ${SITE.name}, Ahmedabad, to your sample or drawing. Supplied across India, exported to Africa and the Middle East.`}
        keywords={`${product.name}, ${product.name} manufacturer, ${cat.toLowerCase()} concrete mixer, concrete mixer spare parts India, concrete mixer parts exporter, ${SITE.name}`}
        path={path}
        ogImage={image}
        jsonLd={jsonLd}
      />

      <section className="bg-white" data-testid="product-detail-page">
        <div className="container-mp pt-6 pb-10 md:pt-8 md:pb-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#3A3F45]">
            <Link to="/" className="hover:text-[#C04028]">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/products" className="hover:text-[#C04028]">Products</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to={`/products?category=${product.category}`} className="hover:text-[#C04028]">{cat}</Link>
          </nav>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Image */}
            <div className="bg-white aspect-[3/2] flex items-center justify-center border border-hairline relative">
              {product.image ? (
                <img src={product.image} alt={`${product.name} for concrete mixer, ${SITE.name}`} className="absolute inset-0 w-full h-full object-contain" />
              ) : (
                <img src="/logo.png" alt="MP Brand logo" style={{ width: "40%", height: "auto", objectFit: "contain", opacity: 0.12 }} />
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#3A3F45]">{cat}</div>
              <h1 className="font-display font-bold text-[40px] md:text-[56px] leading-[1.02] text-black mt-1" data-testid="product-detail-title">
                {product.name}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#3A3F45]">{product.detail}</p>
              {product.note && (
                <p className="mt-3 text-[16px] leading-relaxed text-black font-bold border-l-4 border-[#C04028] pl-4" data-testid="product-export-note">{product.note}</p>
              )}

              <dl className="mt-6 border-t border-hairline text-[15px]">
                {[
                  ["Product code", sku],
                  ["Category", cat],
                  ["Manufacturer", `${SITE.name}, Ahmedabad`],
                  ["Supply", "India, with exports to Africa and the Middle East"],
                  ...(product.specs ? product.specs.map((x) => [x.label, x.value]) : []),
                  [product.specs ? "Price" : "Price and sizes", "On request"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3 border-b border-hairline">
                    <dt className="font-bold uppercase tracking-[0.04em] text-[13px] text-[#3A3F45]">{k}</dt>
                    <dd className="text-right text-black">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary justify-between sm:flex-1"
                  data-testid="product-whatsapp-btn"
                >
                  <span className="inline-flex items-center gap-2"><MessageCircle size={18} /> {isMachine ? "Get a Quote" : "WhatsApp us"}</span>
                  <ArrowRight size={18} strokeWidth={2.5} />
                </a>
                <button
                  type="button"
                  onClick={() => setInquiry(product)}
                  className="btn-secondary justify-between sm:flex-1"
                  data-testid="product-inquire-btn"
                >
                  Inquire now <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </div>
              <a href={tel} className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-black hover:text-[#C04028]">
                <Phone size={16} /> {SITE.phonePrimary}
              </a>
              <a href={tel2} className="mt-1 inline-flex items-center gap-2 text-[15px] font-semibold text-black hover:text-[#C04028]">
                <Phone size={16} /> {SITE.phoneSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-10 md:pb-14" data-testid="product-faq">
        <div className="container-mp">
          <p className="max-w-3xl text-[16px] leading-relaxed text-[#3A3F45]">
            {product.category === "machines"
              ? (product.specs
                ? `Message us on WhatsApp for a quote on ${product.name}. Supplied across India and exported to Africa and the Middle East.`
                : `${product.name} is available in manual and engine operated models. Message us for a quote. Supplied across India and exported to Africa and the Middle East.`)
              : `${product.name} is made in cast iron as standard, or in mild steel or another material to your requirement. Send a sample or drawing for a quote. Supplied across India and exported to Africa and the Middle East.`}
          </p>
          <h2 className="h2-section mt-8 mb-4">{product.name}: common questions</h2>
          <Faq faqs={faqs} id="product-faq-list" />
        </div>
      </section>

      {/* Related */}
      <section className="bg-cream" data-testid="related-products">
        <div className="container-mp py-10 md:py-14">
          <h2 className="font-display font-bold text-[32px] md:text-[40px] leading-none text-black">Related products</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} onInquire={setInquiry} />
            ))}
          </div>
          <Link to="/products" className="btn-secondary mt-8 inline-flex">All products</Link>
        </div>
      </section>

      {/* Sticky mobile bar */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-50 flex bg-white border-t border-hairline"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        data-testid="product-sticky-bar"
      >
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 h-14 font-bold uppercase tracking-wide text-white text-[14px]"
          style={{ backgroundColor: "#25D366" }}
          data-testid="sticky-whatsapp-btn"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
        <a
          href={tel}
          className="w-28 inline-flex items-center justify-center gap-2 h-14 font-bold uppercase tracking-wide text-white text-[14px] bg-black"
          data-testid="sticky-call-btn"
        >
          <Phone size={16} /> Call
        </a>
      </div>
      <div className="md:hidden h-14" aria-hidden="true" />

      <InquiryModal open={!!inquiry} product={inquiry} onClose={() => setInquiry(null)} />
    </>
  );
};

export default ProductDetail;
