import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Phone, MessageCircle, Disc, Cog, Ruler, Settings, CircleDot, Box, Circle, Cylinder,
  OctagonX, Link2, Wrench, Hammer, Layers, Grid2x2,
} from "lucide-react";
import SEO from "../components/SEO";
import HeroAccordion from "../components/HeroAccordion";
import WorldMap from "../components/WorldMap";
import ScrollReveal from "../components/ScrollReveal";
import FactoryVideos from "../components/FactoryVideos";
import { SITE, whatsappChatURL } from "../data/site";
import { categories, getProductBySlug, categoryLabel } from "../data/products";

const categoryIcons = {
  drums: Disc, gears: Cog, shafts: Ruler, clutch: Settings, bearings: CircleDot,
  pedestals: Box, pulleys: Circle, rollers: Cylinder, brakes: OctagonX,
  "chain-wheels": Link2, brackets: Wrench, moulds: Hammer, misc: Layers,
};

const featuredSlugs = [
  "ci-miller-drum-new-model", "ci-miller-drum", "drum-yoke", "yoke",
  "yoke-pedestal", "85-teeth-sayaji-ring", "12t-bevel-gear", "bearing-pulley",
];
const featured = featuredSlugs.map(getProductBySlug).filter(Boolean);

const highlights = [
  { title: "Direct manufacturer — no middleman", image: "/about-workshop.webp", to: "/about" },
  { title: "Pan-India supply to dealers and OEMs", image: "/workshop.webp", to: "/products" },
  { title: "Export ready — Africa and the Middle East", image: "/images/header-products.webp", to: "/contact" },
];

const Home = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "MP Industries",
        url: SITE.domain,
        logo: `${SITE.domain}/logo.png`,
        foundingDate: String(SITE.founded),
        slogan: SITE.tagline,
        sameAs: [],
        contactPoint: [{
          "@type": "ContactPoint",
          telephone: SITE.phonePrimary,
          email: SITE.email,
          contactType: "sales",
          areaServed: ["IN", "Africa", "Middle East"],
          availableLanguage: ["en", "hi", "gu"],
        }],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE.domain}/#localbusiness`,
        name: "MP Industries",
        image: `${SITE.domain}/logo.png`,
        telephone: SITE.phonePrimary,
        email: SITE.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "9D, E Subhash Industrial Estate, Near Sindhwai Mata Mandir, CTM Ramol Road",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: "380026",
          addressCountry: "IN",
        },
        url: SITE.domain,
      },
    ],
  };

  return (
    <>
      <SEO
        title="MP Industries | Concrete Mixer Machine Parts Manufacturer — Ahmedabad, India"
        description="MP Industries — manufacturing 69+ precision concrete mixer machine parts since 1990. Pan-India supply. Export to Africa & Middle East. Built for the machines that build India."
        keywords="concrete mixer parts, cement mixer machine parts, drum & yoke manufacturer, bevel gear, mixer ring gear, mixer pulley, Ahmedabad mixer parts, mixer machine spare parts India, OEM mixer parts, mixer parts export Africa, Middle East mixer supplier"
        path="/"
        jsonLd={jsonLd}
      />

      {/* Mobile intro: say what we do in the first seconds */}
      <section className="md:hidden px-4 pt-5 pb-6 bg-white" data-testid="home-mobile-intro">
        <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-brand">Ahmedabad, India · Since {SITE.founded}</div>
        <h1 className="mt-2 font-display font-extrabold text-[38px] leading-[1.02] text-black" data-testid="home-h1-mobile">
          Cast iron parts for concrete mixer machines
        </h1>
        <p className="mt-3 text-[16px] leading-snug text-[#3A3F45]">
          Drums, yokes, gears, shafts and more. Supplied across India, exported to Africa and the Middle East.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <a href={whatsappChatURL()} target="_blank" rel="noopener noreferrer" className="btn-primary !justify-center !px-3" data-testid="mobile-intro-whatsapp">
            <MessageCircle size={18} strokeWidth={2.5} /> WhatsApp
          </a>
          <a href={`tel:${SITE.phonePrimary.replace(/\s/g, "")}`} className="btn-secondary !justify-center !px-3" data-testid="mobile-intro-call">
            <Phone size={18} strokeWidth={2.5} /> Call us
          </a>
        </div>
      </section>

      <HeroAccordion />

      {/* Main products */}
      {/* Brand banner */}
      <section className="bg-black text-white" data-testid="home-brand-banner">
        <div className="container-mp py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/70">MP Industries · Ahmedabad, India</div>
            <h2 className="mt-3 font-display font-extrabold text-[34px] md:text-[52px] leading-[1.02]" style={{ color: "#fff" }}>
              Cast iron mixer parts, made in India. Shipped to Africa and the Middle East.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/export" className="btn-primary" data-testid="banner-export-cta">Export enquiry <ArrowRight size={18} strokeWidth={2.5} /></Link>
              <Link to="/products" className="inline-flex items-center gap-2 px-[19px] py-3 border border-white text-white text-[14px] font-bold uppercase tracking-[0.04em] hover:bg-white hover:text-black transition-colors">View all products</Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 border-t border-l border-white/25">
            {[
              [SITE.yearsExperience, "Years in business"],
              [SITE.productCount, "Precision cast parts"],
              ["3", "Regions: India, Africa, Middle East"],
            ].map(([v, l]) => (
              <div key={l} className="p-4 md:p-6 border-r border-b border-white/25">
                <div className="font-display font-extrabold text-[40px] md:text-[56px] leading-none">{v}</div>
                <div className="mt-2 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.06em] text-white/70">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-12 md:pt-16 pb-6 md:pb-10" data-testid="home-featured">
        <div className="container-mp">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="h2-section">Our main products</h2>
            <Link to="/products" className="caption-link !w-auto shrink-0" data-testid="featured-view-all">
              <span className="cl-text">View all products</span>
              <ArrowRight size={16} strokeWidth={2.5} className="shrink-0 mt-0.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((p, i) => (
              <ScrollReveal key={p.slug} delay={i * 40} className={`h-full ${i >= 4 ? "max-md:hidden" : ""}`}>
                <Link to={`/products/${p.slug}`} className="card-mp flex flex-col h-full" data-testid={`featured-${p.slug}`}>
                  <div className="bg-white aspect-[3/2] relative">
                    <img src={p.image} alt={p.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-contain" />
                  </div>
                  <div className="p-4 border-t border-hairline flex-1">
                    <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#3A3F45]">{categoryLabel(p.category)}</div>
                    <h3 className="mt-1 font-display font-bold text-[22px] md:text-[24px] leading-[1.05] text-black line-clamp-2">{p.name}</h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section max-md:hidden" data-testid="home-intro">
        <div className="container-mp">
          <ScrollReveal>
            <h1 className="h1-hero max-w-3xl" data-testid="home-h1">The MP Industries range</h1>
            <p className="lead mt-6 max-w-3xl">
              For more than three decades, MP Industries has manufactured precision cast iron parts for cement concrete
              mixer machines in Ahmedabad — supplied to manufacturers, dealers and contractors across India, Africa and the
              Middle East. {SITE.tagline}.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary" data-testid="hero-cta-products">Explore products <ArrowRight size={18} strokeWidth={2.5} /></Link>
              <Link to="/contact" className="btn-secondary" data-testid="hero-cta-contact">Contact us</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Product programme */}
      <section className="pb-10 md:pb-20" data-testid="home-programme">
        <div className="container-mp">
          <h2 className="h2-section mb-6">Our product programme</h2>
          <div className="tile-grid">
            {categories.filter((c) => c.id !== "all").map((c) => {
              const Icon = categoryIcons[c.id] || Layers;
              return (
                <Link key={c.id} to={`/products?category=${c.id}`} className="tile" data-testid={`tile-${c.id}`}>
                  <Icon size={44} strokeWidth={1.25} aria-hidden="true" />
                  <span>{c.label}</span>
                </Link>
              );
            })}
            <Link to="/products" className="tile" data-testid="tile-all">
              <Grid2x2 size={44} strokeWidth={1.25} aria-hidden="true" />
              <span>All products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Factory videos */}
      <section className="pb-10 md:pb-20" data-testid="home-factory">
        <div className="container-mp">
          <h2 className="h2-section">Inside our factory</h2>
          <p className="lead mt-4 max-w-3xl">Real parts, real workshop — casting, finishing and machining at our Ahmedabad unit.</p>
          <div className="mt-8"><FactoryVideos /></div>
        </div>
      </section>

      {/* Highlights */}
      <section className="pb-14 md:pb-20 max-md:hidden" data-testid="home-highlights">
        <div className="container-mp">
          <h2 className="h2-section mb-6">Why buyers choose MP</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <ScrollReveal key={h.title} delay={i * 80}>
                <Link to={h.to} className="group block">
                  <div className="hl-frame">
                    <img src={h.image} alt="" loading="lazy" className="hl-img" />
                  </div>
                  <div className="mt-3 caption-link">
                    <span className="cl-text">{h.title}</span>
                    <ArrowRight size={16} strokeWidth={2.5} className="shrink-0 mt-0.5" aria-hidden="true" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facts */}
      {/* Reach */}
      <section className="pb-14 md:pb-20 max-md:hidden" data-testid="home-reach">
        <div className="container-mp">
          <h2 className="h2-section">Trusted across borders</h2>
          <p className="lead mt-4 max-w-3xl">
            Supplying mixer makers, dealers and contractors across India, with exports to Africa and the Middle East.
          </p>
          <div className="mt-8">
            <WorldMap />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F4F5F7] border-y border-hairline" data-testid="home-cta">
        <div className="container-mp py-14 md:py-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="h1-section">Have a part requirement?</h2>
            <p className="mt-4 text-[18px] text-[#3A3F45]">
              Whether it's a single replacement or a bulk OEM order, send us your spec on WhatsApp — we'll come back with availability and pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={whatsappChatURL()} target="_blank" rel="noopener noreferrer" className="btn-primary" data-testid="cta-whatsapp-btn">
              Chat on WhatsApp <ArrowRight size={18} strokeWidth={2.5} />
            </a>
            <Link to="/contact" className="btn-secondary">Contact page</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
