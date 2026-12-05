import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import Faq from "../components/Faq";
import NotFound from "./NotFound";
import { getPost, blogPosts } from "../data/blogPosts";
import { faqJsonLd } from "../data/faqs";
import { SITE, whatsappChatURL } from "../data/site";

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  const url = `${SITE.domain}/blog/${post.slug}`;
  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.answer,
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE.name },
      publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.domain}/logo.png` } },
    },
    faqJsonLd(post.faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.domain}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.domain}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={`${post.title} | ${SITE.name}`}
        description={post.answer.length > 158 ? `${post.answer.slice(0, 155).trimEnd()}...` : post.answer}
        keywords={`${post.title}, concrete mixer spare parts, ${SITE.name}`}
        path={`/blog/${post.slug}`}
        jsonLd={jsonLd}
      />
      <article className="container-mp pt-6 pb-12 md:pt-8 md:pb-20 max-w-3xl" data-testid="blog-post">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#3A3F45]">
          <Link to="/" className="hover:text-[#C04028]">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/blog" className="hover:text-[#C04028]">Guides</Link>
        </nav>
        <div className="mt-6 text-[12px] font-bold uppercase tracking-[0.1em] text-brand">{post.category}</div>
        <h1 className="mt-2 font-display font-bold text-[36px] md:text-[52px] leading-[1.04] text-black" data-testid="blog-post-title">{post.title}</h1>
        <p className="mt-6 text-[19px] md:text-[21px] leading-relaxed text-black font-medium" data-testid="blog-post-answer">{post.answer}</p>

        {post.blocks.map((b, i) => {
          if (b.t === "h2") return <h2 key={i} className="mt-10 font-display font-bold text-[28px] md:text-[34px] leading-tight text-black">{b.x}</h2>;
          if (b.t === "p") return <p key={i} className="mt-4 text-[17px] leading-relaxed text-[#3A3F45]">{b.x}</p>;
          const Tag = b.t === "ol" ? "ol" : "ul";
          return (
            <Tag key={i} className={`mt-4 pl-6 space-y-2 text-[17px] leading-relaxed text-[#3A3F45] ${b.t === "ol" ? "list-decimal" : "list-disc"}`}>
              {b.x.map((li) => <li key={li}>{li}</li>)}
            </Tag>
          );
        })}

        <h2 className="mt-12 mb-4 font-display font-bold text-[28px] md:text-[34px] leading-tight text-black">Common questions</h2>
        <Faq faqs={post.faqs} id="blog-faq-list" />

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={whatsappChatURL(`Hi ${SITE.name}! I read your guide: ${post.title}. I need a quote.`)} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MessageCircle size={18} /> Get a quote on WhatsApp
          </a>
          <Link to={post.link.to} className="btn-secondary">{post.link.label} <ArrowRight size={18} strokeWidth={2.5} /></Link>
        </div>

        <h2 className="mt-14 mb-2 font-display font-bold text-[24px] text-black">More guides</h2>
        <div className="border-t border-hairline">
          {others.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="block border-b border-hairline py-4 text-[17px] font-bold text-black hover:text-[#C04028]">
              {p.title}
            </Link>
          ))}
        </div>
      </article>
    </>
  );
};

export default BlogPost;
