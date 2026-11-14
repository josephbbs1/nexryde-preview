#!/usr/bin/env node
/**
 * Pre-render a COMPLETE standalone article page per blog post.
 *
 * Strategy (industry-standard static blog generation):
 *   - Each blog post becomes a physical /public/blog/<slug>/index.html file
 *   - The HTML is a fully-styled, standalone article page — not a redirect
 *   - Contains all OG / Twitter / JSON-LD meta tags (for social crawlers)
 *   - Contains the full article body rendered as semantic HTML (for Google
 *     text indexing AND for human visitors)
 *   - Navigation links use plain <a href="/..."> → full page loads back
 *     into the React SPA (which handles everything else)
 *
 * This eliminates the redirect loop that SPA-only prerendering creates, and
 * is actually BETTER for SEO because Google indexes the text in the HTML
 * directly instead of waiting for JS to execute.
 *
 * Run:   cd /app/frontend && node scripts/prerender-blog-og.mjs
 * Auto:  called by /app/backend/gen_sitemap.py
 */
import { BLOG_POSTS } from "../src/data/blog.js";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, "..", "public");
const SITE_URL = (process.env.SITE_URL || "https://nexrydeapp.com").replace(/\/+$/, "");
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.nexryde.app";
const APP_STORE_URL = "https://apps.apple.com/app/id6766440778";

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Convert a single body block to semantic HTML. */
function renderBlock(node) {
  switch (node.type) {
    case "lead":
      return `<p class="lead">${esc(node.text)}</p>`;
    case "p":
      // body content may contain inline HTML (strong, a href) — preserve it
      return `<p>${node.text}</p>`;
    case "h2":
      return `<h2 id="${esc(node.text.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}">${esc(node.text)}</h2>`;
    case "h3":
      return `<h3>${esc(node.text)}</h3>`;
    case "ul":
      return `<ul>${node.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
    case "ol":
      return `<ol>${node.items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
    case "image": {
      const cap = node.caption ? `<figcaption>${esc(node.caption)}</figcaption>` : "";
      return `<figure><img src="${esc(node.src)}" alt="${esc(node.alt)}" loading="lazy" />${cap}</figure>`;
    }
    case "cta": {
      const primaryHref = node.primary?.href === "PLAY_STORE" ? PLAY_STORE_URL : node.primary?.href || "#";
      const primary = node.primary
        ? `<a class="btn btn-primary" href="${esc(primaryHref)}" target="_blank" rel="noopener">${esc(node.primary.label)}</a>`
        : "";
      const secondary = node.secondary
        ? `<a class="btn btn-secondary" href="${esc(node.secondary.href)}">${esc(node.secondary.label)}</a>`
        : "";
      return `<aside class="cta"><h3>${esc(node.heading)}</h3><p>${esc(node.text)}</p><div class="cta-btns">${primary}${secondary}</div></aside>`;
    }
    case "faq": {
      const items = node.items
        .map((q) => `<details class="faq-item"><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`)
        .join("");
      return `<section class="faq"><h2>Frequently Asked Questions</h2>${items}</section>`;
    }
    default:
      return "";
  }
}

function renderPost(post) {
  const seoTitle = post.seo?.title || post.title;
  const seoDesc = post.seo?.description || post.excerpt;
  const heroAbsolute = post.heroImage.startsWith("http")
    ? post.heroImage
    : `${SITE_URL}${post.heroImage}`;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const published = post.publishedAt || new Date().toISOString();
  const publishedReadable = new Date(published).toLocaleDateString("en-NG", {
    year: "numeric", month: "long", day: "numeric",
  });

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

  // FAQ schema (if present)
  const faqBlock = post.body.find((b) => b.type === "faq");
  const faqLd = faqBlock
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqBlock.items.map((q) => ({
          "@type": "Question",
          name: q.q,
          acceptedAnswer: { "@type": "Answer", text: q.a },
        })),
      }
    : null;

  const body = post.body.map(renderBlock).join("\n    ");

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

  <!-- Meta Pixel Code -->
  <script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '3704259373055072');
  fbq('track', 'PageView');
  </script>
  <noscript><img height="1" width="1" style="display:none"
  src="https://www.facebook.com/tr?id=3704259373055072&ev=PageView&noscript=1"
  /></noscript>
  <!-- End Meta Pixel Code -->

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
  <meta name="twitter:title" content="${esc(seoTitle)}" />
  <meta name="twitter:description" content="${esc(seoDesc)}" />
  <meta name="twitter:image" content="${esc(heroAbsolute)}" />
  <meta name="twitter:image:alt" content="${esc(post.heroAlt || post.title)}" />

  <!-- JSON-LD -->
  <script type="application/ld+json">${JSON.stringify(articleLd)}</script>
  ${faqLd ? `<script type="application/ld+json">${JSON.stringify(faqLd)}</script>` : ""}

  <!-- Icons -->
  <link rel="icon" type="image/jpeg" href="https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg" />
  <link rel="apple-touch-icon" href="https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/bsbdyixh_nexryde%20icon.jpeg" />

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;700;800;900&family=Chivo:wght@300;400;500;700&display=swap" rel="stylesheet" />

  <style>
    :root {
      --navy: #0a0e1a; --card: #0d1426; --neon: #4ade80; --neon2: #22c55e;
      --blue: #3b82f6; --white: #ffffff; --g200: #e5e7eb; --g300: #d1d5db;
      --g400: #9ca3af; --g500: #6b7280; --border: rgba(255,255,255,0.06);
    }
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: var(--navy); color: var(--white);
      font-family: 'Chivo', -apple-system, BlinkMacSystemFont, sans-serif;
      line-height: 1.65; -webkit-font-smoothing: antialiased; }
    .nav {
      position: sticky; top: 0; z-index: 10; backdrop-filter: blur(16px);
      background: rgba(10, 14, 26, 0.85);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      max-width: 1180px; margin: 0 auto; padding: 18px 24px;
      display: flex; justify-content: space-between; align-items: center;
    }
    .nav-brand {
      font-family: 'Unbounded', sans-serif; font-weight: 900; font-size: 22px;
      color: var(--white); text-decoration: none; letter-spacing: -0.02em;
    }
    .nav-brand span { color: var(--neon); }
    .nav-links a {
      color: var(--g300); text-decoration: none; margin-left: 24px;
      font-size: 14px; font-weight: 500; transition: color 0.2s;
    }
    .nav-links a:hover { color: var(--neon); }
    .nav-cta {
      background: var(--neon); color: var(--navy); font-weight: 800;
      font-family: 'Unbounded', sans-serif; font-size: 12px;
      padding: 10px 22px; border-radius: 999px; text-decoration: none;
      transition: background 0.2s;
    }
    .nav-cta:hover { background: var(--neon2); }

    .article-header {
      max-width: 780px; margin: 0 auto; padding: 60px 24px 20px;
    }
    .back-link {
      color: var(--neon); text-decoration: none; font-size: 14px;
      display: inline-flex; align-items: center; gap: 6px; margin-bottom: 22px;
    }
    .back-link:hover { text-decoration: underline; }
    .chip {
      display: inline-block; color: var(--neon); font-size: 10px;
      letter-spacing: 0.25em; text-transform: uppercase; font-weight: 700;
      border: 1px solid rgba(74, 222, 128, 0.3); border-radius: 999px;
      padding: 6px 14px; margin-bottom: 20px;
    }
    h1 {
      font-family: 'Unbounded', sans-serif; font-weight: 900;
      font-size: clamp(2rem, 5vw, 3.25rem); line-height: 1.12;
      margin: 0 0 22px; letter-spacing: -0.01em;
    }
    .excerpt {
      font-size: 1.125rem; color: var(--g300); margin: 0 0 28px; max-width: 70ch;
    }
    .meta {
      display: flex; gap: 20px; font-size: 13px; color: var(--g400);
      flex-wrap: wrap; margin-bottom: 0;
    }

    .hero-img {
      max-width: 1180px; margin: 30px auto 0; padding: 0 24px;
    }
    .hero-img img {
      width: 100%; height: auto; border-radius: 20px;
      border: 1px solid var(--border);
      box-shadow: 0 0 60px rgba(74, 222, 128, 0.1);
    }

    .article {
      max-width: 780px; margin: 0 auto; padding: 50px 24px 40px;
    }
    .article h2 {
      font-family: 'Unbounded', sans-serif; font-weight: 900;
      font-size: clamp(1.5rem, 3.5vw, 2rem); color: var(--white);
      margin: 50px 0 18px; line-height: 1.2;
    }
    .article h3 {
      font-family: 'Unbounded', sans-serif; font-weight: 700;
      font-size: 1.25rem; color: var(--neon); margin: 36px 0 12px;
    }
    .article p { font-size: 1.05rem; color: var(--g200); margin: 0 0 18px; }
    .article .lead {
      font-size: 1.2rem; color: var(--white); padding-left: 18px;
      border-left: 3px solid var(--neon); margin: 0 0 28px;
    }
    .article ul, .article ol { padding-left: 20px; margin: 0 0 24px; }
    .article li { color: var(--g200); margin: 10px 0; font-size: 1.05rem; }
    .article a { color: var(--neon); text-decoration: none; border-bottom: 1px dashed rgba(74,222,128,0.3); }
    .article a:hover { border-bottom-style: solid; }
    .article strong { color: var(--white); }

    figure { margin: 36px 0; }
    figure img {
      width: 100%; height: auto; border-radius: 16px; border: 1px solid var(--border);
    }
    figcaption {
      text-align: center; font-size: 0.9rem; color: var(--g500);
      margin-top: 10px; font-style: italic;
    }

    .cta {
      margin: 48px 0; padding: 32px 28px;
      background: linear-gradient(135deg, rgba(74,222,128,0.10), rgba(59,130,246,0.08));
      border: 1px solid rgba(74,222,128,0.3); border-radius: 24px; text-align: center;
    }
    .cta h3 {
      font-family: 'Unbounded', sans-serif; font-weight: 900;
      color: var(--white); margin: 0 0 10px; font-size: 1.5rem;
    }
    .cta p { color: var(--g300); margin: 0 0 22px; }
    .cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .btn {
      font-family: 'Unbounded', sans-serif; font-weight: 900; font-size: 12px;
      padding: 14px 28px; border-radius: 999px; text-decoration: none;
      transition: all 0.2s;
    }
    .btn-primary { background: var(--neon); color: var(--navy); }
    .btn-primary:hover { background: var(--neon2); box-shadow: 0 0 25px rgba(74,222,128,0.45); }
    .btn-secondary { background: transparent; color: var(--white); border: 2px solid rgba(255,255,255,0.15); }
    .btn-secondary:hover { border-color: rgba(74,222,128,0.5); }

    .faq { margin: 48px 0 16px; }
    .faq-item {
      background: var(--card); border: 1px solid var(--border); border-radius: 16px;
      padding: 20px 22px; margin: 12px 0;
    }
    .faq-item summary {
      font-family: 'Unbounded', sans-serif; font-weight: 700;
      font-size: 1.05rem; color: var(--white); cursor: pointer; list-style: none;
    }
    .faq-item summary::-webkit-details-marker { display: none; }
    .faq-item summary::after { content: "+"; float: right; color: var(--neon); font-size: 1.4rem; font-weight: 300; }
    .faq-item[open] summary::after { content: "×"; }
    .faq-item p { margin: 14px 0 0; color: var(--g300); }

    .tags { margin: 30px 0; display: flex; flex-wrap: wrap; gap: 8px; }
    .tag {
      font-size: 12px; color: var(--g400); background: var(--card);
      border: 1px solid var(--border); border-radius: 999px; padding: 5px 12px;
    }

    .share-widget {
      margin: 40px 0 20px; padding: 24px;
      background: var(--card); border: 1px solid var(--border); border-radius: 20px;
      display: flex; flex-direction: column; gap: 18px;
    }
    @media (min-width: 640px) { .share-widget { flex-direction: row; align-items: center; justify-content: space-between; } }
    .share-h {
      font-family: 'Unbounded', sans-serif; font-weight: 700;
      color: var(--white); font-size: 1rem; margin: 0 0 4px;
    }
    .share-sub { color: var(--g400); font-size: 14px; margin: 0; }
    .share-btns { display: flex; gap: 8px; flex-wrap: wrap; }
    .sbtn {
      width: 40px; height: 40px; border-radius: 50%; border: 0;
      display: flex; align-items: center; justify-content: center;
      color: var(--white); cursor: pointer; text-decoration: none;
      font-size: 16px; transition: transform 0.15s;
    }
    .sbtn:hover { transform: scale(1.1); }
    .sbtn-wa { background: #25D366; }
    .sbtn-x  { background: #000000; }
    .sbtn-li { background: #0A66C2; }
    .sbtn-fb { background: #1877F2; }
    .sbtn-copy { background: rgba(255,255,255,0.05); border: 1px solid var(--border); font-size: 18px; }

    .bottom-app-cta {
      margin: 20px 0 60px; text-align: center; padding: 50px 24px;
      border-top: 1px solid var(--border);
    }
    .bottom-app-cta p {
      color: var(--g400); font-size: 14px; margin: 12px 0 0;
    }

    footer { border-top: 1px solid var(--border); padding: 30px 24px; text-align: center; color: var(--g500); font-size: 13px; }

    @media (max-width: 640px) {
      .nav-links { display: none; }
      .meta { font-size: 12px; }
    }
  </style>
</head>
<body>
  <nav class="nav" aria-label="Primary">
    <div class="nav-inner">
      <a class="nav-brand" href="/">NEX<span>RYDE</span></a>
      <div class="nav-links" role="navigation">
        <a href="/">Home</a>
        <a href="/features">Features</a>
        <a href="/safety">Safety</a>
        <a href="/blog">Blog</a>
        <a href="/download">Download</a>
      </div>
      <a class="nav-cta" href="${esc(SITE_URL)}/api/app" rel="noopener">Get the App</a>
    </div>
  </nav>

  <header class="article-header">
    <a class="back-link" href="/blog">← All posts</a>
    <span class="chip">${esc(post.category || "Blog")}</span>
    <h1>${esc(post.title)}</h1>
    <p class="excerpt">${esc(post.excerpt)}</p>
    <div class="meta">
      <span>📅 ${esc(publishedReadable)}</span>
      <span>⏱ ${post.readMinutes || 8} min read</span>
      <span>${esc(post.author || "NEXRYDE Editorial")}</span>
    </div>
  </header>

  <div class="hero-img">
    <img src="${esc(post.heroImage)}" alt="${esc(post.heroAlt || post.title)}" />
  </div>

  <article class="article">
    ${body}

    <div class="tags">
      ${(post.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}
    </div>

    <!-- Share widget -->
    <aside class="share-widget" role="complementary">
      <div class="share-text">
        <p class="share-h">Found this useful?</p>
        <p class="share-sub">Share NEXRYDE with a fellow Nigerian driver or rider.</p>
      </div>
      <div class="share-btns">
        <a class="sbtn sbtn-wa" href="https://wa.me/?text=${encodeURIComponent(post.title + "\n\n" + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="Share on WhatsApp">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>
        <a class="sbtn sbtn-x" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}&via=nexryde" target="_blank" rel="noopener" aria-label="Share on X" title="Share on X">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        </a>
        <a class="sbtn sbtn-li" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn" title="Share on LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </a>
        <a class="sbtn sbtn-fb" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Share on Facebook" title="Share on Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
        </a>
        <button class="sbtn sbtn-copy" onclick="navigator.clipboard.writeText('${esc(url)}').then(()=>{this.innerHTML='✓';setTimeout(()=>{this.innerHTML=this.getAttribute('data-icon')},2000)})" data-icon="🔗" aria-label="Copy link" title="Copy link">🔗</button>
      </div>
    </aside>
  </article>

  <div class="bottom-app-cta">
    <div class="cta-btns">
      <a class="btn btn-primary" href="${esc(PLAY_STORE_URL)}" target="_blank" rel="noopener">Download NEXRYDE on Play Store</a>
      <a class="btn btn-secondary" href="${esc(APP_STORE_URL)}" target="_blank" rel="noopener">Download on the App Store</a>
    </div>
    <p>Nigeria's #1 driver-first ride-hailing app · 0% commission · 30 free trips</p>
  </div>

  <footer>
    © ${new Date().getFullYear()} NEXRYDE. Built in Nigeria, for Nigeria.
  </footer>

  <script>
  /* NEXRYDE ad tracking: counts visits and store-button taps. No name, phone or email is sent. */
  (function () {
    var API = 'https://nexryde-ui.emergent.host/api/marketing/landing-event';
    var PLAY = 'https://play.google.com/store/apps/details?id=com.nexryde.app';
    var IOS = 'https://apps.apple.com/app/id6766440778';
    // The 5 standard UTM fields. Campaign ID lives inside utm_campaign, ad ID inside
    // utm_content, ad-set ID inside utm_term — we do not rely on utm_id.
    var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    // Extra Meta ad macros kept for first-party reporting only. They are not added to
    // the Play Store referrer param or the App Store ct param so the already-live app's
    // existing referrer-parsing contract is untouched.
    var EXTRA_KEYS = ['placement', 'site_source'];
    function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    var vid = get('nx_vid');
    if (!vid) { vid = 'v_' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36); put('nx_vid', vid); }
    var q = new URLSearchParams(location.search);
    var urlTags = {};
    KEYS.concat(EXTRA_KEYS).forEach(function (k) { var v = q.get(k); if (v) urlTags[k] = v.slice(0, 100); });
    var fbclid = !!q.get('fbclid');
    if (fbclid && !urlTags.utm_source) urlTags.utm_source = 'facebook';
    var stored = null;
    try { var s0 = JSON.parse(get('nx_tags') || 'null'); if (s0 && Date.now() - s0.at < 7 * 864e5) stored = s0.t; } catch (e) {}
    // Attribution rule: a visit carrying utm_campaign is a genuine tagged ad click and
    // always becomes the current record (last-campaign-click wins). Otherwise we keep a
    // valid, unexpired stored record intact rather than letting a weaker or untagged
    // later visit blank it out. A weak signal only seeds a fresh record when there is
    // nothing stored yet to protect.
    var tags = {};
    if (urlTags.utm_campaign) {
      tags = urlTags;
      put('nx_tags', JSON.stringify({ t: tags, at: Date.now() }));
    } else if (stored) {
      tags = stored;
    } else if (Object.keys(urlTags).length) {
      tags = urlTags;
      put('nx_tags', JSON.stringify({ t: tags, at: Date.now() }));
    }
    function send(event, extra) {
      var body = { event: event, vid: vid, path: location.pathname, ref: document.referrer || '', fbclid: fbclid };
      KEYS.concat(EXTRA_KEYS).forEach(function (k) { if (tags[k]) body[k] = tags[k]; });
      for (var k in extra) body[k] = extra[k];
      var data = JSON.stringify(body);
      try { if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([data], { type: 'text/plain' }))) return; } catch (e) {}
      try { fetch(API, { method: 'POST', body: data, keepalive: true, mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
    }
    window.nexrydeStoreUrl = function (which) {
      var ct = String(tags.utm_campaign || tags.utm_source || 'nexryde').replace(/[^A-Za-z0-9_-]+/g, '-').slice(0, 40) || 'nexryde';
      if (which === 'ios') return IOS + '?pt=128351096&ct=' + encodeURIComponent(ct) + '&mt=8';
      var ref = [];
      KEYS.forEach(function (k) { if (tags[k]) ref.push(k + '=' + encodeURIComponent(tags[k])); });
      ref.push('nx_vid=' + vid);
      return PLAY + '&referrer=' + encodeURIComponent(ref.join('&'));
    };
    function tagLinks() {
      var links = document.querySelectorAll('a[href*="play.google.com"]');
      for (var i = 0; i < links.length; i++) {
        if ((links[i].getAttribute('href') || '').indexOf('referrer=') === -1) links[i].setAttribute('href', window.nexrydeStoreUrl('android'));
      }
      var apple = document.querySelectorAll('a[href*="apps.apple.com"]');
      for (var j = 0; j < apple.length; j++) {
        if ((apple[j].getAttribute('href') || '').indexOf('pt=128351096') === -1) apple[j].setAttribute('href', window.nexrydeStoreUrl('ios'));
      }
    }
    function startTagging() {
      tagLinks();
      try { new MutationObserver(tagLinks).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startTagging); else startTagging();
    send('page_view', {});
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.indexOf('play.google.com') !== -1) {
        if (href.indexOf('referrer=') === -1) a.setAttribute('href', window.nexrydeStoreUrl('android'));
        send('store_click', { store: 'android' });
        // A store tap is not a completed signup. StoreClick is the only Meta event fired here.
        // CompleteRegistration is never fired from a tap; it must only ever come from the
        // app/backend confirming a real account was created.
        if (window.fbq) window.fbq('trackCustom', 'StoreClick', { store: 'android', utm_campaign: tags.utm_campaign || '' });
      } else if (href.indexOf('apps.apple.com') !== -1) {
        send('store_click', { store: 'ios' });
        if (window.fbq) window.fbq('trackCustom', 'StoreClick', { store: 'ios', utm_campaign: tags.utm_campaign || '' });
      }
    }, true);
  })();
  </script>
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
  console.log(`✔ Pre-rendered ${written} blog article page(s).`);
}

main();
