import { Helmet } from "react-helmet-async";

/**
 * Reusable SEO component. Injects <title>, meta tags, Open Graph, Twitter Card,
 * canonical link, and optional JSON-LD structured data (Article, FAQ, etc.) into
 * the document head via react-helmet-async.
 *
 * Works great with client-side React — Googlebot executes JS and picks up the
 * rendered meta tags.
 */
const SITE_URL = "https://nexryde-preview.emergent.host";
const DEFAULT_OG = "https://customer-assets.emergentagent.com/job_nexryde-preview/artifacts/jmnsa9le_%20NEXRYDE.png";

export default function SEO({
  title,
  description,
  path = "/",
  image = DEFAULT_OG,
  type = "website",
  keywords = [],
  publishedAt,
  modifiedAt,
  author = "NEXRYDE Editorial",
  jsonLd = null,
  noIndex = false,
}) {
  const canonical = `${SITE_URL}${path}`;
  const fullTitle = title.includes("NEXRYDE") ? title : `${title} | NEXRYDE`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(", ")} />}
      {noIndex ? (
        <meta name="robots" content="noindex,nofollow" />
      ) : (
        <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1" />
      )}
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:site_name" content="NEXRYDE" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_NG" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@nexryde" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Article-specific */}
      {type === "article" && publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {type === "article" && modifiedAt && (
        <meta property="article:modified_time" content={modifiedAt} />
      )}
      {type === "article" && <meta property="article:author" content={author} />}

      {/* JSON-LD structured data */}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}

export { SITE_URL };
