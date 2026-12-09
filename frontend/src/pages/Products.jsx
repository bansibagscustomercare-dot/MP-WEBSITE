import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import Faq from "../components/Faq";
import { categorySeo } from "../data/categorySeo";
import { faqJsonLd } from "../data/faqs";
import PageHeader from "../components/PageHeader";
import ProductCard from "../components/ProductCard";
import InquiryModal from "../components/InquiryModal";
import { products, categories } from "../data/products";
import { SITE, whatsappChatURL } from "../data/site";

const Products = () => {
  const [query, setQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category");
  const [category, setCategoryState] = useState(
    categories.some((c) => c.id === initialCat) ? initialCat : "all"
  );
  const setCategory = (id) => {
    setCategoryState(id);
    if (id === "all") setSearchParams({}, { replace: true });
    else setSearchParams({ category: id }, { replace: true });
  };
  const [inquiryProduct, setInquiryProduct] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = category === "all" || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.detail.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  const cs = category !== "all" ? categorySeo[category] : null;
  const catJsonLd = cs
    ? [
        faqJsonLd(cs.faqs),
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.domain}/` },
            { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.domain}/products` },
            { "@type": "ListItem", position: 3, name: cs.h1, item: `${SITE.domain}/products?category=${category}` },
          ],
        },
      ]
    : undefined;

  return (
    <>
      <SEO
        title={cs ? cs.title : "Concrete Mixer Spare Parts Catalogue, 65+ Parts | MP Brand"}
        description={
          cs
            ? cs.meta
            : "Browse 65+ concrete mixer spare parts from MP Brand: drums, ring gears, shafts, bearings, pedestals, pulleys, clutch and brake parts. Supplied across India, exported to Africa and the Middle East."
        }
        keywords={
          cs
            ? `${cs.keywords}, concrete mixer spare parts India, MP Brand`
            : "mixer parts catalogue, concrete mixer drum, mixer bevel gear, mixer ring gear, mixer pulley, mixer clutch, mixer bearing, mixer pinion shaft, concrete mixer spare parts India, mixer parts supplier Ahmedabad"
        }
        path={cs ? `/products?category=${category}` : "/products"}
        jsonLd={catJsonLd}
      />

      <PageHeader
        testId="products-header"
        image="/images/header-export.webp"
        eyebrow="Catalog"
        title={cs ? `${cs.h1}.` : "Our Products."}
        subtext={cs ? cs.answer : "Precision-engineered concrete mixer spare parts. 65+ components for every application."}
      />

      <section
        className="bg-white sticky top-0 z-20"
        style={{ borderBottom: "1px solid #D3D8DD" }}
      >
        <div className="container-mp py-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2" size={18} color="#3D3D3D" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products... e.g. Bevel Gear, Drum, Pulley"
              data-testid="products-search-input"
              aria-label="Search products"
              className="w-full h-11 pl-11 pr-11 border bg-white text-[15px] outline-none focus:border-black"
              style={{ borderColor: "#D3D8DD" }}
            />
            {query && (
              <button
                aria-label="Clear search"
                onClick={() => setQuery("")}
                data-testid="products-search-clear"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 hover:bg-surface flex items-center justify-center"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-nowrap gap-1.5 overflow-x-auto pb-1.5 chip-row" data-testid="category-chips">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`chip ${category === c.id ? "chip-active" : ""}`}
                data-testid={`chip-${c.id}`}
                aria-pressed={category === c.id}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white-section" data-testid="products-grid-section">
        <div className="container-mp pt-8 pb-16 md:pt-10 md:pb-20">
          {filtered.length === 0 ? (
            <div className="text-center py-16 max-w-md mx-auto" data-testid="products-no-results">
              <div style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: 700, fontSize: 28, color: "#1A1A1A" }}>
                No products found
              </div>
              <p className="mt-2" style={{ color: "#3D3D3D", fontSize: 14 }}>
                Try a different search or contact us directly — we'll help you find the right part.
              </p>
              <a
                href={whatsappChatURL("Hi MP Brand! I am looking for a specific part. Can you help?")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 px-5 py-3 font-bold uppercase tracking-wide text-white"
                style={{ backgroundColor: "#25D366", fontSize: 14 }}
                data-testid="no-results-whatsapp-btn"
              >
                <MessageCircle size={18} />
                Ask on WhatsApp
              </a>
            </div>
          ) : (
            <>
              <div
                className="mb-4"
                style={{ fontFamily: "Barlow, sans-serif", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, color: "#3A3F45" }}
                data-testid="products-count"
              >
                Showing {filtered.length} of {products.length} products
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {filtered.map((p, i) => (
                  <div key={p.id} className="h-full">
                    <ProductCard product={p} onInquire={setInquiryProduct} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {cs && (
        <section className="pb-12 md:pb-20" data-testid="category-faq">
          <div className="container-mp">
            <h2 className="h2-section mb-4">{cs.h1}: common questions</h2>
            <Faq faqs={cs.faqs} id="category-faq-list" />
            <p className="mt-6 text-[16px] text-[#3A3F45]">
              Made in cast iron as standard, or in mild steel or other material to your requirement. Send a sample or drawing for a quote.
            </p>
          </div>
        </section>
      )}

      <InquiryModal
        open={!!inquiryProduct}
        product={inquiryProduct}
        onClose={() => setInquiryProduct(null)}
      />
    </>
  );
};

export default Products;
