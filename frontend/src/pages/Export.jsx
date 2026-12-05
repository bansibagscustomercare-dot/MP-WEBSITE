import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Mail, ExternalLink } from "lucide-react";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import WorldMap from "../components/WorldMap";
import ScrollReveal from "../components/ScrollReveal";
import DispatchVideos from "../components/DispatchVideos";
import { SITE, whatsappChatURL } from "../data/site";
import { categories, products } from "../data/products";

const steps = [
  ["01", "Send your enquiry", "Tell us the part, quantity and destination country. A photo or drawing helps."],
  ["02", "Get a quote", "We reply with price and part details for your order."],
  ["03", "Confirm the order", "We confirm specifications with you before we start."],
  ["04", "Dispatch", "We pack the order and share the shipping details with you."],
];

const inputCls =
  "w-full border border-hairline bg-white px-3 py-3 text-[16px] text-black rounded-none focus:outline-none focus:border-black";

const Export = () => {
  const [f, setF] = useState({ name: "", company: "", country: "", parts: "", qty: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const body = () =>
    [
      "Export enquiry — MP Industries",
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Export — MP Industries",
    url: `${SITE.domain}/export`,
    about: "Export of cast iron concrete mixer machine parts from Ahmedabad, India to Africa and the Middle East",
  };

  return (
    <>
      <SEO
        title="Export Concrete Mixer Parts from India | MP Industries, Ahmedabad"
        description="MP Industries exports cast iron concrete mixer machine parts from Ahmedabad, India to Africa and the Middle East. Send an export enquiry for drums, gears, shafts, yokes, pedestals and more."
        keywords="concrete mixer parts exporter India, mixer spare parts export Africa, cast iron mixer parts Middle East, MP Industries export"
        path="/export"
        jsonLd={jsonLd}
      />

      <PageHeader
        image="/images/header-about.webp"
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
            Based in Ahmedabad since {SITE.founded}. We supply mixer makers, dealers and contractors across India, and export to Africa and the Middle East.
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
              MP Industries is part of Metro Engineering.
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
