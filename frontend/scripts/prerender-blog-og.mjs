#!/usr/bin/env node
/**
 * Pre-render physical OG/SEO HTML files for every blog post.
 *
 * Why: React Helmet updates meta tags client-side, but WhatsApp, Facebook,
 * Twitter, iMessage, Slack, Google crawlers DO NOT execute JavaScript. They
 * fetch the raw HTML and read the <meta> tags as they are. That's why
 * sharing /blog/xxx currently shows the homepage preview instead of the
 * post-specific image and title.
 *
 * Fix: Write a physical index.html per post to
 *   /app/frontend/public/blog/<slug>/index.html
 * In production (any proper static host: Nginx, Netlify, S3, Vercel), the
 * file-based route takes precedence over SPA fallback. Crawlers fetching
 * /blog/my-slug get the pre-rendered file with correct OG tags. Human
 * visitors are redirected into the React app via JS so the full interactive
 * post is shown.
 *
 * Run:   cd /app/frontend && node scripts/prerender-blog-og.mjs
 * Auto:  called automatically by /app/backend/gen_sitemap.py
 */
import { BLOG_POSTS } from "../src/data/blog.js";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, "..", "public");
// SITE_URL can be overridden via env at build/deploy time:
//   SITE_URL=https://nexrydeapp.com node scripts/prerender-blog-og.mjs
const SITE_URL = (process.env.SITE_URL || "https://nexrydeapp.com").replace(/\/+$/, "");

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Build the full HTML body for one blog post. */
function renderPost(post) {
  const seoTitle = post.seo?.title || post.title;
  const seoDesc = post.seo?.description || post.excerpt;
  const heroAbsolute = post.heroImage.startsWith("http")
    ? post.heroImage
    : `${SITE_URL}${post.heroImage}`;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const published = post.publishedAt || new Date().toISOString();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: seoDesc,
    image: heroAbsolute,
    datePublished: published,
    dateModified: published,
    author: { "@type": "Organization", name: post.author || "NEXRYDE Editorial" },
    publisher: {
      "@type": "Organization",
      name: "NEXRYDE",
      logo: {
        "@type": "ImageObject",
        url: "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/jmnsa9le_%20NEXRYDE.png",
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: (post.seo?.keywords || post.tags || []).join(", "),
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#0a0e1a" />

  <title>${esc(seoTitle)}</title>
  <meta name="description" content="${esc(seoDesc)}" />
  <meta name="keywords" content="${esc((post.seo?.keywords || post.tags || []).join(", "))}" />
  <meta name="author" content="${esc(post.author || "NEXRYDE Editorial")}" />
  <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />
  <link rel="canonical" href="${esc(url)}" />

  <!-- Open Graph -->
  <meta property="og:site_name" content="NEXRYDE" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(seoTitle)}" />
  <meta property="og:description" content="${esc(seoDesc)}" />
  <meta property="og:image" content="${esc(heroAbsolute)}" />
  <meta property="og:image:alt" content="${esc(post.heroAlt || post.title)}" />
  <meta property="og:image:width" content="1600" />
  <meta property="og:image:height" content="900" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:locale" content="en_NG" />
  <meta property="article:published_time" content="${esc(published)}" />
  <meta property="article:modified_time" content="${esc(published)}" />
  <meta property="article:author" content="${esc(post.author || "NEXRYDE Editorial")}" />
  <meta property="article:section" content="${esc(post.category || "Blog")}" />
  ${(post.tags || []).map((t) => `<meta property="article:tag" content="${esc(t)}" />`).join("\n  ")}

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@nexryde" />
  <meta name="twitter:title" content="${esc(seoTitle)}" />
  <meta name="twitter:description" content="${esc(seoDesc)}" />
  <meta name="twitter:image" content="${esc(heroAbsolute)}" />
  <meta name="twitter:image:alt" content="${esc(post.heroAlt || post.title)}" />

  <!-- JSON-LD -->
  <script type="application/ld+json">${JSON.stringify(articleLd)}</script>

  <!-- Icons -->
  <link rel="icon" type="image/jpeg" href="https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg" />
  <link rel="apple-touch-icon" href="https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg" />

  <!-- For human visitors who hit this file directly: bounce into the React app -->
  <meta http-equiv="refresh" content="0; url=${esc(url)}" />
  <script>
    // Also redirect via JS for better reliability (meta-refresh is blocked in some contexts)
    window.location.replace(${JSON.stringify(url)});
  </script>

  <!-- Inline fallback content so crawlers also index the text -->
  <style>body{background:#0a0e1a;color:#fff;font-family:sans-serif;padding:40px;text-align:center}</style>
</head>
<body>
  <h1>${esc(post.title)}</h1>
  <p>${esc(seoDesc)}</p>
  <p><a href="${esc(url)}" style="color:#4ade80">Continue to the full article →</a></p>
</body>
</html>
`;
}

function main() {
  let written = 0;
  for (const post of BLOG_POSTS) {
    const dir = join(PUBLIC_DIR, "blog", post.slug);
    mkdirSync(dir, { recursive: true });
    const file = join(dir, "index.html");
    writeFileSync(file, renderPost(post), "utf-8");
    console.log(`  [og] wrote ${file}`);
    written++;
  }
  console.log(`✔ Pre-rendered ${written} blog OG pages.`);
}

main();
