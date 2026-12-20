const BOT_REGEX =
  /googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|facebookexternalhit|whatsapp|twitterbot|linkedinbot|telegrambot|slackbot|discordbot|applebot/i;

function esc(str: unknown): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHtml(opts: {
  title: string;
  description: string;
  keywords?: string;
  canonical: string;
  image?: string;
  bodyHtml: string;
}) {
  const ogImage = opts.image
    ? opts.image.startsWith("http")
      ? opts.image
      : `https://pcfl.in${opts.image.startsWith("/") ? "" : "/"}${opts.image}`
    : "https://pcfl.in/logo.png";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(opts.title)}</title>
    <meta name="description" content="${esc(opts.description)}" />
    ${opts.keywords ? `<meta name="keywords" content="${esc(opts.keywords)}" />` : ""}
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${esc(opts.canonical)}" />
    <meta property="og:title" content="${esc(opts.title)}" />
    <meta property="og:description" content="${esc(opts.description)}" />
    <meta property="og:url" content="${esc(opts.canonical)}" />
    <meta property="og:image" content="${esc(ogImage)}" />
    <meta property="og:type" content="website" />
  </head>
  <body>
    <header>
      <nav>
        <a href="https://pcfl.in/">Home</a> |
        <a href="https://pcfl.in/about">About Us</a> |
        <a href="https://pcfl.in/services">Services</a> |
        <a href="https://pcfl.in/blog">Blog</a> |
        <a href="https://pcfl.in/contact">Contact</a>
      </nav>
    </header>
    <main>
      ${opts.bodyHtml}
    </main>
    <footer>
      <p>PCFL Pest Control &amp; Fumigation Lab | Call 7415200070</p>
    </footer>
  </body>
</html>`;
}

// PCFL serves Madhya Pradesh only — removed city pages return a real 404.
const REMOVED_PATHS = new Set([
  "/pest-control-bhubaneswar",
  "/pest-control-cuttack",
  "/pest-control-rourkela",
  "/pest-control-puri",
  "/pest-control-sambalpur",
  "/pest-control-berhampur",
]);

export default async function handler(request: Request, context: { next: () => Promise<Response> }) {
  const requestPath = new URL(request.url).pathname.replace(/\/$/, "") || "/";
  if (REMOVED_PATHS.has(requestPath)) {
    return new Response(
      "<!doctype html><html><head><title>Page Not Found | PCFL Pest Control</title>" +
        '<meta name="robots" content="noindex, nofollow" /></head>' +
        "<body><h1>404 - Page Not Found</h1>" +
        '<p>This page does not exist. <a href="/">Go to PCFL home</a></p></body></html>',
      {
        status: 404,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      }
    );
  }

  const ua = request.headers.get("user-agent") || "";
  if (!BOT_REGEX.test(ua)) {
    return context.next();
  }

  const url = new URL(request.url);
  const path = url.pathname;

  if (
    path.startsWith("/assets/") ||
    path.startsWith("/images/") ||
    path.startsWith("/.netlify/") ||
    path.startsWith("/admin") ||
    path === "/sitemap.xml" ||
    path === "/robots.txt"
  ) {
    return context.next();
  }

  const supabaseUrl = (Deno.env.get("VITE_SUPABASE_URL") || Deno.env.get("SUPABASE_URL") || "").trim();
  const supabaseKey = (
    Deno.env.get("VITE_SUPABASE_ANON_KEY") ||
    Deno.env.get("SUPABASE_ANON_KEY") ||
    ""
  ).trim();

  if (!supabaseUrl || !supabaseKey) {
    return context.next();
  }

  const headers = {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
  };

  try {
    // 1. Dynamic Blog Post (/blog/:slug)
    if (path.startsWith("/blog/")) {
      const slug = path.replace(/^\/blog\//, "").replace(/\/$/, "");
      if (slug) {
        const res = await fetch(
          `${supabaseUrl}/rest/v1/cms_posts?slug=eq.${encodeURIComponent(slug)}&status=eq.published&limit=1`,
          { headers }
        );
        if (res.ok) {
          const rows = await res.json();
          const post = rows?.[0];
          if (post) {
            const blocks = Array.isArray(post.content_blocks) ? post.content_blocks : [];
            const bodyHtml = `
              <article>
                <h1>${esc(post.title)}</h1>
                <p>${esc(post.excerpt)}</p>
                ${blocks
                  .map(
                    (b: any) => `
                  <section>
                    ${b.heading ? `<h2>${esc(b.heading)}</h2>` : ""}
                    <p>${esc(b.body)}</p>
                    ${
                      Array.isArray(b.bullets) && b.bullets.length
                        ? `<ul>${b.bullets.map((li: string) => `<li>${esc(li)}</li>`).join("")}</ul>`
                        : ""
                    }
                    ${b.tipBox ? `<blockquote>${esc(b.tipBox)}</blockquote>` : ""}
                  </section>`
                  )
                  .join("")}
              </article>`;

            return new Response(
              renderHtml({
                title: post.seo_title || `${post.title} | PCFL Pest Control`,
                description: post.seo_description || post.excerpt || post.title,
                keywords: post.seo_keywords || "",
                canonical: `https://pcfl.in/blog/${post.slug}`,
                image: post.featured_image,
                bodyHtml,
              }),
              { headers: { "Content-Type": "text/html; charset=utf-8" } }
            );
          }
        }
      }
      return context.next();
    }

    // 2. Dynamic Location / Custom Page (/:slug)
    const slug = path.replace(/^\//, "").replace(/\/$/, "");
    if (slug && !["about", "services", "contact", "blog"].includes(slug)) {
      const res = await fetch(
        `${supabaseUrl}/rest/v1/cms_pages?slug=eq.${encodeURIComponent(slug)}&status=eq.published&limit=1`,
        { headers }
      );
      if (res.ok) {
        const rows = await res.json();
        const page = rows?.[0];
        if (page) {
          const sections = Array.isArray(page.sections) ? page.sections : [];
          const bodyHtml = sections
            .map((sec: any) => {
              if (sec.type === "hero") {
                return `<section><h1>${esc(sec.heading)}</h1><p>${esc(sec.subheading)}</p></section>`;
              }
              if (sec.type === "richText") {
                return `<section><h2>${esc(sec.heading)}</h2>${(sec.paragraphs || [])
                  .map((p: string) => `<p>${esc(p)}</p>`)
                  .join("")}<ul>${(sec.bullets || [])
                  .map((b: string) => `<li>${esc(b)}</li>`)
                  .join("")}</ul></section>`;
              }
              if (sec.type === "cards") {
                return `<section><h2>${esc(sec.heading)}</h2>${(sec.cards || [])
                  .map(
                    (c: any) =>
                      `<div><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p></div>`
                  )
                  .join("")}</section>`;
              }
              if (sec.type === "split") {
                return `<section><h2>${esc(sec.heading)}</h2><p>${esc(sec.body)}</p><ul>${(
                  sec.bullets || []
                )
                  .map((b: string) => `<li>${esc(b)}</li>`)
                  .join("")}</ul></section>`;
              }
              if (sec.type === "faq") {
                return `<section><h2>${esc(sec.heading)}</h2>${(sec.items || [])
                  .map(
                    (f: any) =>
                      `<div><h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p></div>`
                  )
                  .join("")}</section>`;
              }
              if (sec.type === "cta") {
                return `<section><h2>${esc(sec.heading)}</h2><p>${esc(sec.subheading)}</p></section>`;
              }
              return "";
            })
            .join("\n");

          return new Response(
            renderHtml({
              title: page.seo_title || `${page.title} | PCFL Pest Control`,
              description: page.seo_description || page.title,
              keywords: page.seo_keywords || "",
              canonical: `https://pcfl.in/${page.slug}`,
              bodyHtml,
            }),
            { headers: { "Content-Type": "text/html; charset=utf-8" } }
          );
        }
      }
    }
  } catch (err) {
    console.warn("[crawler-seo] Edge error:", err);
  }

  return context.next();
}
