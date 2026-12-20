const SITE_ORIGIN = (process.env.URL || "https://pcfl.in").replace(/\/$/, "");

const CORE_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
];

const FALLBACK_PUBLISHED_SLUGS = [
  "pest-control-dewas",
  "termite-control-indore",
  "pest-control-bhopal",
  "pest-control-ujjain",
  "pest-control-shajapur",
];

// PCFL serves Madhya Pradesh only. These removed city slugs must never
// appear in the sitemap, even if a stale database row says "published".
const REMOVED_SLUGS = new Set([
  "pest-control-bhubaneswar",
  "pest-control-cuttack",
  "pest-control-rourkela",
  "pest-control-puri",
  "pest-control-sambalpur",
  "pest-control-berhampur",
]);

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function handler() {
  const supabaseUrl = (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "").trim();
  const supabaseKey = (
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    ""
  ).trim();

  const urls = CORE_ROUTES.map((r) => ({
    loc: `${SITE_ORIGIN}${r.path}`,
    changefreq: r.changefreq,
    priority: r.priority,
    lastmod: null,
  }));

  let fetchedFromDb = false;

  if (supabaseUrl && supabaseKey) {
    try {
      const headers = {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      };
      const [pagesRes, postsRes] = await Promise.all([
        fetch(
          `${supabaseUrl}/rest/v1/cms_pages?status=eq.published&select=slug,updated_at`,
          { headers }
        ),
        fetch(
          `${supabaseUrl}/rest/v1/cms_posts?status=eq.published&select=slug,published_at`,
          { headers }
        ),
      ]);

      if (pagesRes.ok) {
        const pages = await pagesRes.json();
        if (Array.isArray(pages) && pages.length > 0) {
          fetchedFromDb = true;
          for (const p of pages) {
            if (!p.slug || REMOVED_SLUGS.has(p.slug)) continue;
            urls.push({
              loc: `${SITE_ORIGIN}/${p.slug}`,
              changefreq: "weekly",
              priority: "0.9",
              lastmod: p.updated_at ? String(p.updated_at).slice(0, 10) : null,
            });
          }
        }
      }

      if (postsRes.ok) {
        const posts = await postsRes.json();
        if (Array.isArray(posts)) {
          for (const post of posts) {
            if (!post.slug) continue;
            urls.push({
              loc: `${SITE_ORIGIN}/blog/${post.slug}`,
              changefreq: "weekly",
              priority: "0.7",
              lastmod: post.published_at ? String(post.published_at).slice(0, 10) : null,
            });
          }
        }
      }
    } catch (err) {
      console.warn("[sitemap] Supabase fetch error:", err);
    }
  }

  if (!fetchedFromDb) {
    for (const slug of FALLBACK_PUBLISHED_SLUGS) {
      urls.push({
        loc: `${SITE_ORIGIN}/${slug}`,
        changefreq: "monthly",
        priority: "0.9",
        lastmod: null,
      });
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>${
      u.lastmod ? `\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>` : ""
    }
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
    body,
  };
}
