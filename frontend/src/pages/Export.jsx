import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Mail, ExternalLink } from "lucide-react";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import WorldMap from "../components/WorldMap";
import ScrollReveal from "../components/ScrollReveal";
import DispatchVideos from "../components/DispatchVideos";
import FactoryGallery from "../components/FactoryGallery";
import Faq from "../components/Faq";
import { faqJsonLd, exportFaqs } from "../data/faqs";
import { SITE, whatsappChatURL } from "../data/site";
import { categories, products } from "../data/products";

const steps = [
  ["01", "Send your enquiry", "Send the part name, tooth count or a sample photo or drawing on WhatsApp or email."],
  ["02", "Get a quote", "We confirm the part, material and quantity and send a quote."],
  ["03", "We manufacture", "Parts are made at our Ahmedabad unit to your sample or drawing."],
  ["04", "Pack and dispatch", "We pack, load and dispatch by container. The videos above show real loadings."],
];

const inputCls =
  "w-full border border-hairline bg-white px-3 py-3 text-[16px] text-black rounded-none focus:outline-none focus:border-black";

const Export = () => {
  const [f, setF] = useState({ name: "", company: "", country: "", parts: "", qty: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const body = () =>
    [
      "Export enquiry — MP Brand",
      `Name: ${f.name || "-"}`,
      `Company: ${f.company || "-"}`,
      `Country: ${f.country || "-"}`,
      `Parts needed: ${f.parts || "-"}`,
      `Quantity: ${f.qty || "-"}`,
    ].join("\n");

  const mailHref = `mailto:${SITE.email}?subject=${encodeURIComponent("Export enquiry")}&body=${encodeURIComponent(body())}`;

  const cats = categories
    .filter((c) => c.id !== "all")
    .map((c) => ({ ...c, count: products.filter((p) => p.category === c.id).length }))
    .filter((c) => c.count > 0);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Export concrete mixer parts from India | MP Brand",
      url: `${SITE.domain}/export`,
      about: "Export of cast iron concrete mixer spare parts from Ahmedabad, India to Africa and the Middle East",
    },
    faqJsonLd(exportFaqs),
    ...[1, 2, 3, 4].map((n, i) => ({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: ["Lifting a mixer drum into the container", "Loading the container", "Getting parts ready", "Container ready for loading"][i],
      description: "Export dispatch of concrete mixer parts at the MP Brand factory in Ahmedabad.",
      thumbnailUrl: `${SITE.domain}/images/export/dispatch-${n}.webp`,
      contentUrl: `${SITE.domain}/videos/dispatch-${n}.mp4`,
      uploadDate: "2026-12-05",
    })),
  ];

  return (
    <>
      <SEO
        title="Concrete Mixer Parts Exporter from India | Africa and Middle East | MP Brand"
        description="MP Brand exports cast iron concrete mixer parts from Ahmedabad to Africa and the Middle East. Drums, ring gears, shafts, yokes and more. Send a sample or drawing for a quote."
        keywords="concrete mixer parts exporter India, concrete mixer spare parts supplier Africa, concrete mixer parts Middle East, cast iron mixer parts exporter, Indian mixer spare parts exporter, Miller Sayaji ring gear export, mixer drum exporter"
        path="/export"
        jsonLd={jsonLd}
      />

      <PageHeader
        image="/images/header-export.webp"
        eyebrow="Export"
        title="From Ahmedabad to Africa and the Middle East."
        subtext="Cast iron concrete mixer parts, supplied to buyers outside India."
        testId="export-header"
      />

      {/* Where we supply */}
      <section className="section" data-testid="export-map">
        <div className="container-mp">
          <h2 className="h2-section">Where we supply</h2>
          <p className="lead mt-4 max-w-3xl">
            MP Brand is an Indian exporter of concrete mixer spare parts, shipping from Ahmedabad to buyers in Africa and the Middle East.
            We make 72 cast iron and steel parts, including drums, ring gears, shafts and yokes, and we are GST and IEC registered.
            Send us a sample, drawing or photo with the part name and we will quote.
          </p>
          <div className="mt-8">
            <WorldMap />
          </div>
        </div>
      </section>

      {/* What we export */}
      <section className="pb-12 md:pb-20" data-testid="export-range">
        <div className="container-mp">
          <h2 className="h2-section">What we export</h2>
          <p className="lead mt-4 max-w-3xl">{SITE.productCount} cast iron parts for concrete mixer machines. Pick a category to see the parts.</p>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-hairline">
            {cats.map((c) => (
              <Link
                key={c.id}
                to={`/products?category=${c.id}`}
                className="group p-4 md:p-6 border-r border-b border-hairline bg-white hover:bg-black hover:text-white transition-colors flex items-center justify-between gap-3"
              >
                <span>
                  <span className="block font-display font-bold text-[22px] md:text-[26px] leading-none">{c.label}</span>
                  <span className="block mt-2 text-[12px] font-bold uppercase tracking-[0.06em] opacity-70">{c.count} parts</span>
                </span>
                <ArrowRight size={18} strokeWidth={2.5} className="shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our factory */}
      <section className="pb-12 md:pb-20" data-testid="export-factory">
        <div className="container-mp">
          <h2 className="h2-section">See where your parts are made</h2>
          <p className="lead mt-4 max-w-3xl">Real photos of our Ahmedabad factory.</p>
          <div className="mt-8"><FactoryGallery ids={[0, 2]} /></div>
        </div>
      </section>

      {/* Dispatch videos */}
      <section className="pb-12 md:pb-20" data-testid="export-dispatch">
        <div className="container-mp">
          <h2 className="h2-section">Export dispatch</h2>
          <p className="lead mt-4 max-w-3xl">Loading parts into the container at our Ahmedabad unit.</p>
          <div className="mt-8"><DispatchVideos /></div>
        </div>
      </section>

      {/* How an order works */}
      <section className="bg-[#F4F5F7] border-y border-hairline" data-testid="export-steps">
        <div className="container-mp section">
          <h2 className="h2-section">How an export order works</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {steps.map(([n, t, d], i) => (
              <ScrollReveal key={n} delay={i * 60} className="h-full">
                <div className="bg-white border border-hairline p-6 h-full">
                  <div className="font-display font-extrabold text-[44px] leading-none text-[#C04028]">{n}</div>
                  <h3 className="mt-4 font-display font-bold text-[24px] leading-tight text-black">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#3A3F45]">{d}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who we supply + documents + FAQ */}
      <section className="pb-12 md:pb-20" data-testid="export-faq">
        <div className="container-mp">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="h2-section">Who we supply</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#3A3F45]">
                Concrete mixer manufacturers, spare-part dealers, importers and contractors who need replacement parts for mixer machines.
                Many buyers run Indian-pattern mixers such as Miller and Sayaji types and need matching drums, rings and gears.
                Parts are made in cast iron as standard, or in mild steel or another material to your requirement.
              </p>
            </div>
            <div>
              <h2 className="h2-section">Documents we hold</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#3A3F45]">
                GST and IEC registered, and we share the certificates on request. The IEC is the Importer-Exporter Code issued in India for international trade.
                Tell us your country and port and we will handle the export paperwork with you.
              </p>
            </div>
          </div>
          <h2 className="h2-section mt-12 mb-4">Export FAQ</h2>
          <Faq faqs={exportFaqs} id="export-faq-list" />
        </div>
      </section>

      {/* Enquiry form */}
      <section className="section" data-testid="export-enquiry">
        <div className="container-mp grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="h2-section">Export enquiry</h2>
            <p className="lead mt-4">
              Fill this in and send it to us on WhatsApp or email. We will reply with a quote.
            </p>
            <ul className="mt-6 space-y-2 text-[16px] text-[#3A3F45]">
              <li>WhatsApp: <a className="font-bold text-black hover:text-[#C04028]" href={whatsappChatURL()}>{SITE.phonePrimary}</a></li>
              <li>Email: <a className="font-bold text-black hover:text-[#C04028] break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
          </div>

          <form className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()} data-testid="export-form">
            <label className="block text-[13px] font-bold uppercase tracking-[0.06em]">Your name
              <input className={`${inputCls} mt-2 font-normal normal-case tracking-normal`} value={f.name} onChange={set("name")} autoComplete="name" />
            </label>
            <label className="block text-[13px] font-bold uppercase tracking-[0.06em]">Company
              <input className={`${inputCls} mt-2 font-normal normal-case tracking-normal`} value={f.company} onChange={set("company")} autoComplete="organization" />
            </label>
            <label className="block text-[13px] font-bold uppercase tracking-[0.06em] sm:col-span-2">Destination country
              <input className={`${inputCls} mt-2 font-normal normal-case tracking-normal`} value={f.country} onChange={set("country")} autoComplete="country-name" />
            </label>
            <label className="block text-[13px] font-bold uppercase tracking-[0.06em] sm:col-span-2">Parts needed
              <textarea rows={3} className={`${inputCls} mt-2 font-normal normal-case tracking-normal`} value={f.parts} onChange={set("parts")} placeholder="e.g. CI Miller Drum, 85 Teeth Sayaji Ring" />
            </label>
            <label className="block text-[13px] font-bold uppercase tracking-[0.06em] sm:col-span-2">Quantity
              <input className={`${inputCls} mt-2 font-normal normal-case tracking-normal`} value={f.qty} onChange={set("qty")} />
            </label>
            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3">
              <a href={whatsappChatURL(body())} target="_blank" rel="noopener noreferrer" className="btn-primary !justify-center" data-testid="export-send-whatsapp">
                <MessageCircle size={18} strokeWidth={2.5} /> Send on WhatsApp
              </a>
              <a href={mailHref} className="btn-secondary !justify-center" data-testid="export-send-email">
                <Mail size={18} strokeWidth={2.5} /> Send by email
              </a>
            </div>
          </form>
        </div>
      </section>

      {/* Metro */}
      <section className="bg-[#F4F5F7] border-y border-hairline" data-testid="export-metro">
        <div className="container-mp py-10 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-6">
            <img src="/metro-logo.webp" alt="Metro Engineering" style={{ height: 56, width: "auto" }} />
            <p className="max-w-xl text-[16px] leading-relaxed text-[#3A3F45]">
              MP Brand is part of Metro Engineering.
            </p>
          </div>
          <a href={SITE.metroUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary self-start md:self-auto" data-testid="export-metro-link">
            Visit metroahmd.com <ExternalLink size={16} strokeWidth={2.5} />
          </a>
        </div>
      </section>
    </>
  );
};

export default Export;
