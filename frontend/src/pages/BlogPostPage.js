import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Clock, Share2 } from "lucide-react";
import { RevealSection, ParticleBackground } from "../components/UIHelpers";
import SEO, { SITE_URL } from "../components/SEO";
import ShareWidget from "../components/ShareWidget";
import { getPostBySlug, getAllPosts } from "../data/blog";
import { PLAY_STORE_URL } from "../config/appLinks";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Render one content block from the post body array. Blocks are kept small
// and readable — no recursive nesting, one type per block.
function Block({ node, postSlug }) {
  switch (node.type) {
    case "lead":
      return (
        <p className="text-lg sm:text-xl text-gray-200 font-['Chivo'] leading-relaxed mb-8 border-l-4 border-[#4ade80] pl-5">
          {node.text}
        </p>
      );
    case "p":
      return (
        <p
          className="text-gray-300 font-['Chivo'] leading-relaxed mb-5 text-base sm:text-lg"
          dangerouslySetInnerHTML={{ __html: node.text }}
        />
      );
    case "h2":
      return (
        <h2
          id={node.text.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
          className="font-['Unbounded'] font-black text-2xl sm:text-3xl text-white mt-14 mb-5 leading-tight scroll-mt-28"
        >
          {node.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="font-['Unbounded'] font-bold text-xl text-[#4ade80] mt-10 mb-3 leading-snug">
          {node.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="mb-6 space-y-3">
          {node.items.map((item, i) => (
            <li
              key={i}
              className="flex gap-3 text-gray-300 font-['Chivo'] leading-relaxed text-base sm:text-lg"
            >
              <span className="text-[#4ade80] mt-1.5 flex-shrink-0">▸</span>
              <span dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-6 space-y-4 list-none counter-reset-item">
          {node.items.map((item, i) => (
            <li
              key={i}
              className="flex gap-4 text-gray-300 font-['Chivo'] leading-relaxed text-base sm:text-lg"
            >
              <span className="font-['Unbounded'] font-black text-[#4ade80] text-lg flex-shrink-0 w-8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ol>
      );
    case "image":
      return (
        <figure className="my-10">
          <div className="rounded-2xl overflow-hidden border border-white/5">
            <img
              src={node.src}
              alt={node.alt}
              loading="lazy"
              className="w-full h-auto"
            />
          </div>
          {node.caption && (
            <figcaption className="text-center text-sm text-gray-500 font-['Chivo'] mt-3 italic">
              {node.caption}
            </figcaption>
          )}
        </figure>
      );
    case "cta":
      return (
        <div
          data-testid="post-cta"
          className="my-12 bg-gradient-to-br from-[#4ade80]/10 via-[#0d1426] to-[#3b82f6]/10 border border-[#4ade80]/30 rounded-3xl p-8 sm:p-10 text-center"
        >
          <h3 className="font-['Unbounded'] font-black text-xl sm:text-2xl text-white mb-3">
            {node.heading}
          </h3>
          <p className="text-gray-300 font-['Chivo'] mb-6 text-sm sm:text-base">
            {node.text}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {node.primary && (
              <a
                href={node.primary.href === "PLAY_STORE" ? PLAY_STORE_URL : node.primary.href}
                target={node.primary.href === "PLAY_STORE" ? "_blank" : undefined}
                rel={node.primary.href === "PLAY_STORE" ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0a0e1a] font-black font-['Unbounded'] text-xs py-3.5 px-7 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(74,222,128,0.5)]"
              >
                {node.primary.label} <ArrowRight size={14} />
              </a>
            )}
            {node.secondary && (
              <Link
                to={node.secondary.href}
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/20 text-white hover:border-[#4ade80]/50 font-bold font-['Unbounded'] text-xs py-3.5 px-7 rounded-full transition-all"
              >
                {node.secondary.label}
              </Link>
            )}
          </div>
        </div>
      );
    case "faq":
      return (
        <section className="my-12" data-testid="post-faq">
          <h2 className="font-['Unbounded'] font-black text-2xl sm:text-3xl text-white mt-12 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {node.items.map((q, i) => (
              <details
                key={i}
                className="bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/30 rounded-2xl p-5 transition-colors group"
              >
                <summary className="cursor-pointer font-['Unbounded'] font-bold text-white text-base sm:text-lg list-none flex justify-between items-start gap-4">
                  <span>{q.q}</span>
                  <span className="text-[#4ade80] flex-shrink-0 mt-1 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <p className="text-gray-300 font-['Chivo'] mt-4 leading-relaxed">
                  {q.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      );
    default:
      return null;
  }
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) return <Navigate to="/blog" replace />;

  // Build JSON-LD structured data for Google rich results (Article + FAQ)
  const faqBlock = post.body.find((b) => b.type === "faq");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
      headline: post.title,
      description: post.excerpt,
      image: `${SITE_URL}${post.heroImage}`,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: { "@type": "Organization", name: post.author, url: SITE_URL },
      publisher: {
        "@type": "Organization",
        name: "NEXRYDE",
        logo: {
          "@type": "ImageObject",
          url: "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/jmnsa9le_%20NEXRYDE.png",
        },
      },
      keywords: post.tags.join(", "),
    },
  ];

  if (faqBlock) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqBlock.items.map((q) => ({
        "@type": "Question",
        name: q.q,
        acceptedAnswer: { "@type": "Answer", text: q.a },
      })),
    });
  }

  const otherPosts = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="blog-post-page">
      <SEO
        title={post.seo.title}
        description={post.seo.description}
        path={`/blog/${post.slug}`}
        image={`${SITE_URL}${post.heroImage}`}
        type="article"
        publishedAt={post.publishedAt}
        modifiedAt={post.publishedAt}
        keywords={post.seo.keywords}
        jsonLd={jsonLd}
      />

      {/* HERO */}
      <article>
        <header className="relative pt-10 sm:pt-20 pb-8 sm:pb-10 overflow-hidden">
          <ParticleBackground />
          <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
            <RevealSection>
              <Link
                to="/blog"
                data-testid="back-to-blog"
                className="inline-flex items-center gap-2 min-h-[44px] text-[#4ade80] font-['Chivo'] text-sm mb-6 hover:gap-3 transition-all"
              >
                <ArrowLeft size={14} /> All posts
              </Link>
              <span className="inline-block text-[10px] tracking-[0.25em] uppercase font-bold text-[#4ade80] font-['Chivo'] border border-[#4ade80]/30 rounded-full px-3 py-1 mb-5">
                {post.category}
              </span>
              <h1 className="font-['Unbounded'] font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15] mb-6">
                {post.title}
              </h1>
              <p className="text-lg text-gray-300 font-['Chivo'] leading-relaxed mb-8 max-w-3xl">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400 font-['Chivo']">
                <span className="flex items-center gap-2">
                  <Calendar size={14} className="text-[#4ade80]" /> {formatDate(post.publishedAt)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={14} className="text-[#4ade80]" /> {post.readMinutes} min read
                </span>
                <span>{post.author}</span>
              </div>
            </RevealSection>
          </div>
        </header>

        {/* Hero image */}
        <RevealSection>
          <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 mb-10 sm:mb-16">
            <div className="rounded-3xl overflow-hidden border border-white/5 shadow-[0_0_60px_rgba(74,222,128,0.1)]">
              <img
                src={post.heroImage}
                alt={post.heroAlt}
                loading="eager"
                className="w-full h-auto"
              />
            </div>
          </div>
        </RevealSection>

        {/* Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-8 lg:px-12 pb-10 sm:pb-16">
          {post.body.map((node, i) => (
            <Block key={i} node={node} postSlug={post.slug} />
          ))}

          <ShareWidget
            url={`${SITE_URL}/blog/${post.slug}`}
            title={post.title}
            excerpt={post.excerpt}
          />
        </div>

        {/* Tags */}
        <div className="max-w-3xl mx-auto px-4 sm:px-8 lg:px-12 pb-8 sm:pb-12">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-gray-400 font-['Chivo'] bg-[#0d1426] border border-white/5 rounded-full px-3 py-1.5"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* More posts */}
      {otherPosts.length > 0 && (
        <section className="py-12 sm:py-20 bg-[#060a14] border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12">
            <h2 className="font-['Unbounded'] font-black text-2xl sm:text-3xl text-white mb-10">
              Keep reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group block bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 rounded-2xl overflow-hidden transition-all"
                >
                  <div className="aspect-video overflow-hidden">
                    <img src={p.heroImage} alt={p.heroAlt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-['Unbounded'] font-bold text-sm text-white group-hover:text-[#4ade80] transition-colors leading-tight">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
