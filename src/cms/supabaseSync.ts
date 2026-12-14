import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type {
  CmsBlogPost,
  CmsHomePage,
  CmsPage,
  CmsSiteSettings,
  CmsStoreData,
} from "./types";

interface DbPageRow {
  id: string;
  slug: string;
  title: string;
  status: "published" | "draft";
  page_type: "location" | "custom";
  city_name: string | null;
  state_name: string | null;
  show_in_navbar: boolean;
  show_in_footer: boolean;
  nav_label: string | null;
  nav_order: number;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  sections: CmsPage["sections"] | null;
  updated_at: string;
}

interface DbPostRow {
  id: string;
  slug: string;
  title: string;
  status: "published" | "draft";
  published_at: string;
  featured_image: string | null;
  featured_image_alt: string | null;
  excerpt: string | null;
  category: string | null;
  author_name: string | null;
  author_role: string | null;
  read_time: number;
  featured: boolean;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  content_blocks: CmsBlogPost["contentBlocks"] | null;
}

function rowToPage(row: DbPageRow): CmsPage {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    status: row.status,
    pageType: row.page_type,
    cityName: row.city_name || "",
    stateName: row.state_name || "",
    showInNavbar: Boolean(row.show_in_navbar),
    showInFooter: Boolean(row.show_in_footer),
    navLabel: row.nav_label || row.title,
    navOrder: Number(row.nav_order ?? 10),
    seoTitle: row.seo_title || "",
    seoDescription: row.seo_description || "",
    seoKeywords: row.seo_keywords || "",
    sections: Array.isArray(row.sections) ? row.sections : [],
    updatedAt: row.updated_at || new Date().toISOString(),
  };
}

function pageToRow(page: CmsPage): DbPageRow {
  return {
    id: page.id,
    slug: page.slug,
    title: page.title,
    status: page.status,
    page_type: page.pageType,
    city_name: page.cityName || "",
    state_name: page.stateName || "",
    show_in_navbar: page.showInNavbar,
    show_in_footer: page.showInFooter,
    nav_label: page.navLabel || page.title,
    nav_order: page.navOrder,
    seo_title: page.seoTitle || "",
    seo_description: page.seoDescription || "",
    seo_keywords: page.seoKeywords || "",
    sections: page.sections,
    updated_at: page.updatedAt || new Date().toISOString(),
  };
}

function rowToPost(row: DbPostRow): CmsBlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    status: row.status,
    publishedAt: row.published_at,
    featuredImage: row.featured_image || "/images/pests/termite.png",
    featuredImageAlt: row.featured_image_alt || row.title,
    excerpt: row.excerpt || "",
    category: row.category || "General",
    authorName: row.author_name || "PCFL Expert Team",
    authorRole: row.author_role || "Certified Pest Control Specialists",
    readTime: Number(row.read_time ?? 4),
    featured: Boolean(row.featured),
    seoTitle: row.seo_title || "",
    seoDescription: row.seo_description || "",
    seoKeywords: row.seo_keywords || "",
    contentBlocks: Array.isArray(row.content_blocks) ? row.content_blocks : [],
  };
}

function postToRow(post: CmsBlogPost): DbPostRow {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    status: post.status,
    published_at: post.publishedAt || new Date().toISOString(),
    featured_image: post.featuredImage,
    featured_image_alt: post.featuredImageAlt || post.title,
    excerpt: post.excerpt,
    category: post.category,
    author_name: post.authorName,
    author_role: post.authorRole,
    read_time: post.readTime,
    featured: post.featured,
    seo_title: post.seoTitle || "",
    seo_description: post.seoDescription || "",
    seo_keywords: post.seoKeywords || "",
    content_blocks: post.contentBlocks,
  };
}

export interface CloudFetchResult {
  homePage?: CmsHomePage;
  siteSettings?: CmsSiteSettings;
  pages: CmsPage[];
  posts: CmsBlogPost[];
  isEmptyDb: boolean;
}

export async function fetchCloudCmsData(): Promise<CloudFetchResult | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const [globalsRes, pagesRes, postsRes] = await Promise.all([
    supabase.from("cms_globals").select("key, data"),
    supabase.from("cms_pages").select("*").order("nav_order", { ascending: true }),
    supabase.from("cms_posts").select("*").order("published_at", { ascending: false }),
  ]);

  if (globalsRes.error || pagesRes.error || postsRes.error) {
    console.warn(
      "[Supabase CMS] Read warning:",
      globalsRes.error || pagesRes.error || postsRes.error
    );
    return null;
  }

  let homePage: CmsHomePage | undefined;
  let siteSettings: CmsSiteSettings | undefined;

  for (const row of globalsRes.data || []) {
    if (row.key === "homePage" && row.data) {
      homePage = row.data as CmsHomePage;
    } else if (row.key === "siteSettings" && row.data) {
      siteSettings = row.data as CmsSiteSettings;
    }
  }

  const pages = ((pagesRes.data || []) as DbPageRow[]).map(rowToPage);
  const posts = ((postsRes.data || []) as DbPostRow[]).map(rowToPost);
  const isEmptyDb = !homePage && pages.length === 0 && posts.length === 0;

  return { homePage, siteSettings, pages, posts, isEmptyDb };
}

export async function saveCloudGlobal(
  key: "homePage" | "siteSettings",
  value: CmsHomePage | CmsSiteSettings
): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { error } = await supabase.from("cms_globals").upsert({
    key,
    data: value,
    updated_at: new Date().toISOString(),
  });
  return error ? error.message : null;
}

export async function upsertCloudPage(page: CmsPage): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { error } = await supabase.from("cms_pages").upsert(pageToRow(page));
  return error ? error.message : null;
}

export async function deleteCloudPage(id: string): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { error } = await supabase.from("cms_pages").delete().eq("id", id);
  return error ? error.message : null;
}

export async function upsertCloudPost(post: CmsBlogPost): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { error } = await supabase.from("cms_posts").upsert(postToRow(post));
  return error ? error.message : null;
}

export async function deleteCloudPost(id: string): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { error } = await supabase.from("cms_posts").delete().eq("id", id);
  return error ? error.message : null;
}

export async function seedCloudDatabase(data: CmsStoreData): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) return "Supabase is not configured.";

  const [gHome, gSettings, pagesRes, postsRes] = await Promise.all([
    supabase.from("cms_globals").upsert({
      key: "homePage",
      data: data.homePage,
      updated_at: new Date().toISOString(),
    }),
    supabase.from("cms_globals").upsert({
      key: "siteSettings",
      data: data.siteSettings,
      updated_at: new Date().toISOString(),
    }),
    supabase.from("cms_pages").upsert(data.pages.map(pageToRow)),
    supabase.from("cms_posts").upsert(data.posts.map(postToRow)),
  ]);

  const err = gHome.error || gSettings.error || pagesRes.error || postsRes.error;
  return err ? err.message : null;
}

export async function uploadCmsMediaFile(
  file: File
): Promise<{ url?: string; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: "Supabase not configured" };
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filePath = `uploads/${Date.now()}-${safeName}`;
  const { error } = await supabase.storage
    .from("cms-media")
    .upload(filePath, file, { upsert: false });

  if (error) {
    return { error: error.message };
  }

  const { data } = supabase.storage.from("cms-media").getPublicUrl(filePath);
  return { url: data.publicUrl };
}
