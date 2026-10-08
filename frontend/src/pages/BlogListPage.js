import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { RevealSection, SectionLabel, ParticleBackground } from "../components/UIHelpers";
import SEO, { SITE_URL } from "../components/SEO";
import { getAllPosts } from "../data/blog";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogListPage() {
  const posts = getAllPosts();

  // JSON-LD Blog schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "NEXRYDE Blog",
    url: `${SITE_URL}/blog`,
    description:
      "Official NEXRYDE blog — news, launch announcements, driver tips, rider guides, and updates from Nigeria's #1 driver-first ride-hailing app.",
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      image: `${SITE_URL}${p.heroImage}`,
      datePublished: p.publishedAt,
      author: { "@type": "Organization", name: p.author },
    })),
  };

  return (
    <div className="bg-[#0a0e1a] pt-20" data-testid="blog-list-page">
      <SEO
        title="NEXRYDE Blog — Ride-Hailing News, Driver Tips & Launch Updates from Nigeria"
        description="Official NEXRYDE blog. Launch announcements, driver earnings guides, safety news, and ride-hailing tips from Nigeria's #1 driver-first ride-hailing app."
        path="/blog"
        keywords={[
          "NEXRYDE blog",
          "Nigerian ride-hailing blog",
          "ride-hailing news Nigeria",
          "driver tips Nigeria",
          "NEXRYDE news",
          "ride-hailing Nigeria 2026",
        ]}
        jsonLd={jsonLd}
      />

      {/* HERO */}
      <section className="relative pt-16 sm:pt-28 pb-10 sm:pb-16 overflow-hidden neon-grid">
        <ParticleBackground />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#4ade80]/5 blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
          <RevealSection>
            <SectionLabel text="The NEXRYDE Blog" />
            <h1 className="font-['Unbounded'] font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-5">
              Ride-Hailing,{" "}
              <span className="text-[#4ade80]" style={{ textShadow: "0 0 30px rgba(74,222,128,0.6)" }}>
                Reimagined
              </span>
            </h1>
            <p className="text-gray-300 font-['Chivo'] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Launch announcements, driver earnings guides, safety updates, and everything
              Nigerians need to know about ride-hailing in 2026 — straight from the NEXRYDE team.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="pb-14 sm:pb-24" data-testid="blog-posts">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Featured (first) post */}
          {posts[0] && (
            <RevealSection>
              <Link
                to={`/blog/${posts[0].slug}`}
                data-testid={`blog-featured-${posts[0].slug}`}
                className="group block mb-12 relative rounded-3xl overflow-hidden bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 transition-all duration-500 hover:shadow-[0_0_50px_rgba(74,222,128,0.15)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-64 lg:h-[420px] overflow-hidden">
                    <img
                      src={posts[0].heroImage}
                      alt={posts[0].heroAlt}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#0a0e1a]/60" />
                    <span className="absolute top-4 left-4 text-[10px] tracking-[0.25em] uppercase font-bold font-['Chivo'] bg-[#4ade80] text-[#0a0e1a] px-3 py-1.5 rounded-full">
                      Featured
                    </span>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#4ade80] font-['Chivo'] mb-3">
                      {posts[0].category}
                    </span>
                    <h2 className="font-['Unbounded'] font-black text-2xl sm:text-3xl text-white mb-4 leading-tight group-hover:text-[#4ade80] transition-colors">
                      {posts[0].title}
                    </h2>
                    <p className="text-gray-400 font-['Chivo'] leading-relaxed mb-6 text-sm sm:text-base">
                      {posts[0].excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 font-['Chivo'] mb-6">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} /> {formatDate(posts[0].publishedAt)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} /> {posts[0].readMinutes} min read
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[#4ade80] font-['Chivo'] font-bold text-sm group-hover:gap-3 transition-all">
                      Read the full story <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </RevealSection>
          )}

          {/* Remaining posts (future) */}
          {posts.length > 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.slice(1).map((p, i) => (
                <RevealSection key={p.slug} delay={i * 0.08}>
                  <Link
                    to={`/blog/${p.slug}`}
                    data-testid={`blog-card-${p.slug}`}
                    className="group block bg-[#0d1426] border border-white/5 hover:border-[#4ade80]/40 rounded-2xl overflow-hidden h-full transition-all duration-300"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={p.heroImage}
                        alt={p.heroAlt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#4ade80] font-['Chivo']">
                        {p.category}
                      </span>
                      <h3 className="font-['Unbounded'] font-bold text-base text-white my-3 leading-tight group-hover:text-[#4ade80] transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-sm text-gray-400 font-['Chivo'] leading-relaxed mb-4 line-clamp-3">
                        {p.excerpt}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-gray-500 font-['Chivo']">
                        <span>{formatDate(p.publishedAt)}</span>
                        <span>·</span>
                        <span>{p.readMinutes} min</span>
                      </div>
                    </div>
                  </Link>
                </RevealSection>
              ))}
            </div>
          )}

          {/* Coming soon placeholder */}
          {posts.length === 1 && (
            <RevealSection delay={0.2}>
              <div className="text-center mt-8 bg-[#0d1426] border border-white/5 rounded-2xl p-10" data-testid="blog-more-soon">
                <p className="text-gray-400 font-['Chivo'] text-sm">
                  More stories dropping every week — driver guides, safety news,
                  earnings playbooks, and city spotlights. Subscribe via social or
                  <Link to="/contact" className="text-[#4ade80] hover:underline ml-1">get in touch</Link>.
                </p>
              </div>
            </RevealSection>
          )}
        </div>
      </section>
    </div>
  );
}
