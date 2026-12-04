import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, MessageCircle, Phone } from "lucide-react";
import SEO from "../components/SEO";
import ProductCard from "../components/ProductCard";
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
  const waText = `Hi MP Industries! I am interested in ${product.name}. Please share details and price.`;
  const waUrl = whatsappChatURL(waText);
  const tel = `tel:${SITE.phonePrimary.replace(/\s+/g, "")}`;
  const sku = `MP-${String(product.id).padStart(3, "0")}`;

  const orgRef = { "@type": "Organization", name: SITE.name, url: SITE.domain };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: `${product.detail} Manufactured by ${SITE.name}, Ahmedabad, India.`,
      sku,
      mpn: sku,
      category: `Concrete mixer machine parts > ${cat}`,
      image: [image],
      url,
      brand: { "@type": "Brand", name: SITE.name },
      manufacturer: orgRef,
      // No price is published, so no "offers" block (prices are on request).
    },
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
        title={`${product.name} | ${cat} — MP Industries, Ahmedabad`}
        description={`${product.name}: ${product.detail} Cast iron mixer machine part by MP Industries, Ahmedabad. Supplied across India. Get a quote on WhatsApp.`}
        keywords={`${product.name}, ${cat.toLowerCase()}, concrete mixer parts, mixer spare parts India, MP Industries`}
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
                <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-contain" />
              ) : (
                <img src="/logo.png" alt="MP Industries logo" style={{ width: "40%", height: "auto", objectFit: "contain", opacity: 0.12 }} />
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#3A3F45]">{cat}</div>
              <h1 className="font-display font-bold text-[40px] md:text-[56px] leading-[1.02] text-black mt-1" data-testid="product-detail-title">
                {product.name}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#3A3F45]">{product.detail}</p>

              <dl className="mt-6 border-t border-hairline text-[15px]">
                {[
                  ["Product code", sku],
                  ["Category", cat],
                  ["Manufacturer", `${SITE.name}, Ahmedabad`],
                  ["Supply", "India, with exports to Africa and the Middle East"],
                  ["Price and sizes", "On request"],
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
                  <span className="inline-flex items-center gap-2"><MessageCircle size={18} /> WhatsApp us</span>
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
            </div>
          </div>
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
