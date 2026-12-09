import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Factory, Users, Globe2, BadgeCheck } from "lucide-react";
import SEO from "../components/SEO";
import Timeline from "../components/Timeline";
import ScrollReveal from "../components/ScrollReveal";
import FactoryVideos from "../components/FactoryVideos";
import FactoryGallery from "../components/FactoryGallery";

const stats = [
  { value: "35+", label: "Years in Business" },
  { value: "65+", label: "Parts" },
  { value: "Pan-India", label: "Supply Network" },
  { value: "3", label: "Continents Served" },
];

const milestones = [
  {
    year: "1990",
    title: "The Beginning",
    desc: "MP Brand founded in Ahmedabad. Precision parts for cement concrete mixer machines.",
    popover: "MP Brand founded in Ahmedabad. Started manufacturing precision parts for cement concrete mixer machines from a single workshop.",
    pill: "1st Generation",
  },
  {
    year: "2000",
    title: "Expansion",
    desc: "Expanded product range and grew the distribution network across Gujarat and neighbouring states.",
    popover: "Expanded the catalog to cover most mixer drive components and grew the dealer network across Gujarat and neighbouring Indian states.",
  },
  {
    year: "2017",
    title: "New Chapter",
    desc: "Acquired by current management. Renewed focus on quality and global reach.",
    popover: "Acquired by the current management. Renewed focus on quality, modernisation and expanding reach to pan-India and international markets.",
    pill: "2nd Generation",
  },
  {
    year: "2022",
    title: "Machinery Upgrade",
    desc: "Invested in advanced manufacturing equipment. Elevated precision and production capacity across all 65+ product lines.",
    popover: "Invested in advanced CNC and casting equipment. Lifted production capacity and tolerances across the full 65+ part catalog.",
  },
  {
    year: "2026",
    title: "New Generation",
    desc: "Third generation joins. Fresh vision, global direction — 35 years of legacy.",
    popover: "Third generation joins the business. Fresh vision, global direction — building on 35 years of manufacturing legacy.",
    pill: "3rd Generation",
  },
];

const About = () => {
  return (
    <>
      <SEO
        title="About MP Brand | 35+ Years Manufacturing Mixer Parts in Ahmedabad"
        description="Established 1990. Acquired & relaunched 2017. MP Brand manufactures 65+ precision concrete mixer machine parts, plus complete machines, in Ahmedabad — trusted by OEMs and dealers across India, Africa and the Middle East."
        keywords="MP Brand Ahmedabad, mixer parts manufacturer history, concrete mixer parts company, registered mixer parts brand"
        path="/about"
      />

      {/* Hero: whole factory photo, full width, not cropped */}
      <header className="bg-black" data-testid="about-header">
        <div className="relative">
          <img
            src="/images/about-hero.webp"
            alt="MP Brand factory entrance in Ahmedabad"
            width="2200"
            height="1094"
            loading="eager"
            className="block w-full h-auto"
          />
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" aria-hidden="true" />
          <div className="hidden md:block absolute inset-x-0 bottom-0">
            <div className="container-mp pb-8">
              <div className="eyebrow eyebrow-light">About MP Brand</div>
              <h1 className="mt-3" style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: 800, color: "#fff", fontSize: "clamp(36px, 5.2vw, 60px)", lineHeight: 1.02 }}>
                35+ Years of Precision.
              </h1>
              <p className="mt-2 max-w-2xl" style={{ fontFamily: "Barlow, sans-serif", color: "rgba(255,255,255,0.85)", fontSize: 17, lineHeight: 1.6 }}>
                Trusted by manufacturers, dealers and contractors across India, Africa and the Middle East.
              </p>
            </div>
          </div>
        </div>
        <div className="md:hidden container-mp py-6">
          <div className="eyebrow eyebrow-light">About MP Brand</div>
          <h1 className="mt-2" style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: 800, color: "#fff", fontSize: 38, lineHeight: 1.02 }}>
            35+ Years of Precision.
          </h1>
          <p className="mt-2" style={{ fontFamily: "Barlow, sans-serif", color: "rgba(255,255,255,0.85)", fontSize: 16, lineHeight: 1.6 }}>
            Trusted by manufacturers, dealers and contractors across India, Africa and the Middle East.
          </p>
        </div>
      </header>

      {/* ── Story split ─────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="container-mp section grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <ScrollReveal>
            <div className="eyebrow">Our Story</div>
            <h2 className="h1-section mt-3">
              Three decades of building<br />
              <span style={{ color: "#C04028" }}>India's mixer machines.</span>
            </h2>
            <div
              className="mt-5 space-y-3 max-w-[520px]"
              style={{ color: "#3D3D3D", fontSize: 15, lineHeight: 1.7 }}
            >
              <p>
                MP Brand was founded in 1990 in Ahmedabad and has been manufacturing
                precision parts for cement concrete mixer machines for over three decades.
                Our reputation rests on quality, reliability and consistency.
              </p>
              <p>
                In 2017, the business was acquired by the current management and relaunched
                with renewed focus on modernisation, pan-India reach and active export to
                Africa and the Middle East.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80} className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="card-mp p-5 text-center flex flex-col justify-center min-h-[110px]"
                data-testid={`about-stat-${s.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
                    fontWeight: 700,
                    color: "#C04028",
                    fontSize: 28,
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  className="mt-2"
                  style={{ fontFamily: "Barlow, sans-serif", fontSize: 10, textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.12em", color: "#3D3D3D" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* ── Factory floor: whole photo with the text overlaid on it ─── */}
      <section className="relative bg-black" data-testid="about-workshop-strip">
        <img
          src="/images/about-factory.webp"
          alt="Inside the MP Brand factory in Ahmedabad: casting and finishing floor"
          width="2400"
          height="881"
          loading="lazy"
          className="block w-full max-md:h-[340px] max-md:object-cover md:h-auto"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent max-md:bg-gradient-to-t max-md:from-black/85 max-md:via-black/20 max-md:to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 flex items-end md:items-center">
          <div className="container-mp w-full pb-5 md:pb-0">
            <div className="md:max-w-[46%]">
              <div style={{ fontFamily: "Barlow, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(255,255,255,0.75)" }}>
                AHMEDABAD, INDIA · EST. 1990
              </div>
              <h2 className="mt-2 md:mt-3" style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: 700, color: "#fff", fontSize: "clamp(22px, 3.2vw, 38px)", lineHeight: 1.12 }}>
                Three decades of precision.<br />
                One name you can trust.
              </h2>
              <div style={{ width: 48, height: 2, backgroundColor: "#C04028", margin: "18px 0" }} aria-hidden="true" />
              <p style={{ fontFamily: "Barlow, sans-serif", fontSize: "clamp(12px, 1.6vw, 15px)", color: "rgba(255,255,255,0.82)", maxWidth: 440, lineHeight: 1.65 }}>
                From a single workshop in Ahmedabad to a pan-India supply network and
                international export — MP Brand has been building the parts that
                keep India's construction moving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ────────────────────────────────────────────────── */}
      <section className="bg-white-section">
        <div className="container-mp section">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="eyebrow" style={{ display: "inline-flex" }}>Our Journey</div>
            <h2 className="h1-section mt-3">Three Decades of Precision.</h2>
            <p className="lead mt-3">
              From a small Ahmedabad workshop to a multi-generation manufacturing legacy.
            </p>
          </ScrollReveal>

          <ScrollReveal className="mt-16 md:mt-20">
            <Timeline items={milestones} />
          </ScrollReveal>
        </div>
      </section>

      {/* ── Leadership / Director messages ──────────────────────────── */}
      <section className="bg-cream" data-testid="about-leadership">
        <div className="container-mp section">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
            <div className="eyebrow" style={{ display: "inline-flex" }}>Our Leadership</div>
            <h2 className="h1-section mt-3">The People Behind MP Brand</h2>
            <p className="lead mt-3">
              Three generations of manufacturing expertise, guided by a commitment to
              quality and long-term partnerships.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                name: "Hemant Patel",
                initials: "HP",
                title: "Managing Director",
                /* When real photo is provided, replace the initials circle with:
                   <img src="/images/hemant-patel.jpg" alt="Hemant Patel" />
                   styled as circle: border-radius:50%, width/height 96px,
                   border:3px solid #C04028, object-fit:cover */
                message:
                  "MP Brand was built on one simple belief — if a part carries our name, it has to be right. Over three decades, we have supplied components to hundreds of manufacturers across India and abroad, and that belief has never changed. What started as a small workshop in Ahmedabad has grown into a business that reaches Africa and the Middle East — but the commitment to precision and reliability remains the same as day one.",
              },
              {
                name: "Mitesh Patel",
                initials: "MP",
                title: "Director",
                /* When real photo is provided, replace the initials circle with:
                   <img src="/images/mitesh-patel.jpg" alt="Mitesh Patel" /> */
                message:
                  "I grew up around these machines and these parts. Taking over meant understanding not just the products, but the trust our customers place in us every time they place an order. My focus has been on modernising our operations, expanding our reach, and making MP Brand the first name that comes to mind when someone needs a concrete mixer part — anywhere in India or overseas.",
              },
            ].map((d, i) => (
              <ScrollReveal
                key={d.name}
                delay={i * 80}
                className="bg-white relative transition-shadow"
                style={{
                  border: "1px solid #E8E8E8",
                  borderRadius: 0,
                  padding: 36,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                data-testid={`director-card-${d.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {/* Photo placeholder — initials circle */}
                <div className="flex flex-col items-center">
                  <div
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: "50%",
                      backgroundColor: "#F7F6F2",
                      border: "3px solid #C04028",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    aria-hidden="true"
                  >
                    <span
                      style={{
                        fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
                        fontWeight: 700,
                        fontSize: 28,
                        color: "#C04028",
                        lineHeight: 1,
                      }}
                    >
                      {d.initials}
                    </span>
                  </div>
                  <div
                    className="mt-2"
                    style={{
                      fontFamily: "Barlow, sans-serif",
                      fontSize: 10,
                      color: "#3D3D3D",
                    }}
                  >
                    Photo coming soon
                  </div>
                </div>

                <h3
                  className="mt-4 text-center"
                  style={{
                    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#1A1A1A",
                    lineHeight: 1.2,
                  }}
                >
                  {d.name}
                </h3>
                <div
                  className="text-center mt-1"
                  style={{
                    fontFamily: "Barlow, sans-serif",
                    fontSize: 12,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#C04028",
                  }}
                >
                  {d.title}
                </div>
                <div
                  className="text-center mt-0.5"
                  style={{
                    fontFamily: "Barlow, sans-serif",
                    fontSize: 13,
                    color: "#3D3D3D",
                  }}
                >
                  MP Brand
                </div>

                <div
                  style={{
                    height: 1,
                    backgroundColor: "#E8E8E8",
                    margin: "20px 0",
                  }}
                  aria-hidden="true"
                />

                <div style={{ position: "relative" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: -20,
                      left: -6,
                      fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
                      fontSize: 64,
                      color: "#C04028",
                      opacity: 0.3,
                      lineHeight: 0,
                      pointerEvents: "none",
                    }}
                  >
                    “
                  </span>
                  <p
                    style={{
                      fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
                      fontStyle: "italic",
                      fontWeight: 400,
                      fontSize: 16,
                      color: "#3D3D3D",
                      lineHeight: 1.8,
                      position: "relative",
                    }}
                  >
                    {d.message}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── On the shop floor ───────────────────────────────────────── */}
      <section className="bg-white-section" data-testid="about-factory">
        <div className="container-mp section">
          <div className="eyebrow">On the Shop Floor</div>
          <h2 className="h1-section mt-3">Made in our own workshop.</h2>
          <p className="lead mt-4 max-w-3xl">From casting to finishing and machining, every part is handled at our Ahmedabad unit.</p>
          <div className="mt-8"><FactoryGallery /></div>
          <div className="mt-6"><FactoryVideos ids={[1, 4, 5, 6]} cols="sm:grid-cols-2" /></div>
        </div>
      </section>

      {/* ── What We Make ────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="container-mp section">
          <ScrollReveal>
            <div className="eyebrow">What We Make</div>
            <h2 className="h1-section mt-3">65+ precision-engineered components, plus complete machines.</h2>
            <p className="lead mt-3 max-w-3xl">
              From drums and yokes to gears, bearings, clutch systems, shafts, and pulleys —
              covering virtually every mechanical need of a concrete mixer machine.
            </p>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "Drums & Yokes", "Gears & Rings", "Shafts", "Bearings",
              "Pedestals", "Pulleys", "Rollers", "Brakes & Clutch",
            ].map((item, i) => (
              <ScrollReveal key={item} delay={i * 40} className="card-mp p-4 text-center">
                <div style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: 600, fontSize: 16, color: "#1A1A1A" }}>
                  {item}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who We Serve ────────────────────────────────────────────── */}
      <section className="bg-white-section">
        <div className="container-mp section">
          <ScrollReveal>
            <div className="eyebrow">Who We Serve</div>
            <h2 className="h1-section mt-3">Manufacturers, OEMs, contractors & dealers.</h2>
          </ScrollReveal>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Factory, title: "Mixer Manufacturers", body: "Direct supply of cast and machined components to cement mixer OEMs across India." },
              { icon: Users, title: "OEM Suppliers & Dealers", body: "Bulk supply partnerships with equipment dealers and parts distributors." },
              { icon: ShieldCheck, title: "Construction Contractors", body: "Replacement parts and consumables for active construction equipment fleets." },
              { icon: Globe2, title: "International Buyers", body: "Active export shipments to clients in Africa and the Middle East." },
            ].map(({ icon: Icon, title, body }, i) => (
              <ScrollReveal key={title} delay={i * 50} className="card-mp p-5 flex gap-3.5">
                <div className="shrink-0 w-10 h-10 rounded-none flex items-center justify-center" style={{ backgroundColor: "transparent" }}>
                  <Icon size={18} color="#C04028" />
                </div>
                <div>
                  <h3 style={{ fontFamily: "Barlow, sans-serif", fontWeight: 600, fontSize: 18, color: "#1A1A1A" }}>{title}</h3>
                  <p className="mt-1" style={{ color: "#3D3D3D", fontSize: 14, lineHeight: 1.6 }}>{body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Trust MP ────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="container-mp section">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <div className="eyebrow" style={{ display: "inline-flex" }}>Why Trust MP</div>
            <h2 className="h1-section mt-3">Built on the basics that matter.</h2>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              { icon: BadgeCheck, label: "Registered ® Trademark" },
              { icon: ShieldCheck, label: "35+ Years Experience" },
              { icon: Factory, label: "65+ Parts" },
              { icon: Globe2, label: "Pan-India + Export" },
              { icon: Users, label: "Direct Manufacturer" },
            ].map(({ icon: Icon, label }, i) => (
              <ScrollReveal key={label} delay={i * 50} className="card-mp p-4 text-center">
                <Icon size={22} color="#C04028" className="mx-auto" />
                <div className="mt-2" style={{ fontFamily: "Barlow, sans-serif", fontWeight: 600, fontSize: 13, color: "#1A1A1A", lineHeight: 1.4 }}>
                  {label}
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/contact" className="btn-primary" data-testid="about-cta-contact">
              Start an inquiry
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
