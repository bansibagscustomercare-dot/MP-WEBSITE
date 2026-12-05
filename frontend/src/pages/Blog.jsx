import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import { blogPosts } from "../data/blogPosts";
import { SITE } from "../data/site";

const Blog = () => (
  <>
    <SEO
      title="Concrete Mixer Parts Guides and Blog | MP Brand"
      description="Buyer guides on concrete mixer spare parts: how to order from a sample, identify a ring gear, cast iron vs mild steel, and importing from India."
      keywords="concrete mixer spare parts guide, mixer ring gear guide, import concrete mixer parts from India, cast iron vs mild steel mixer parts"
      path="/blog"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "MP Brand guides",
        url: `${SITE.domain}/blog`,
        blogPost: blogPosts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.domain}/blog/${p.slug}`, datePublished: p.date })),
      }}
    />
    <PageHeader
      testId="blog-header"
      image="/images/header-products.webp"
      eyebrow="Guides"
      title="Mixer parts guides."
      subtext="Plain answers for buyers of concrete mixer spare parts in India, Africa and the Middle East."
    />
    <section className="section" data-testid="blog-list">
      <div className="container-mp grid gap-0 border-t border-hairline">
        {blogPosts.map((p) => (
          <Link
            key={p.slug}
            to={`/blog/${p.slug}`}
            className="group block border-b border-hairline py-6 md:py-8"
            data-testid={`blog-card-${p.slug}`}
          >
            <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-brand">{p.category}</div>
            <h2 className="mt-2 font-display font-bold text-[26px] md:text-[34px] leading-tight text-black group-hover:text-[#C04028]">{p.title}</h2>
            <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-[#3A3F45]">{p.answer}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.06em] text-black">
              Read guide <ArrowRight size={16} strokeWidth={2.5} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  </>
);

export default Blog;
