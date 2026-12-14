import { useState } from "react";
import { Plus, Edit3, Trash2, Eye, ArrowLeft, Save, Image as ImageIcon } from "lucide-react";
import { useCms } from "@/cms/CmsContext";
import type { CmsBlogPost } from "@/cms/types";
import MediaPickerModal from "./MediaPickerModal";

function slugify(val: string) {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createBlankPost(): CmsBlogPost {
  const id = `post-${Date.now()}`;
  return {
    id,
    title: "New Pest Control Guide",
    slug: `pest-control-guide-${Date.now().toString().slice(-4)}`,
    status: "draft",
    publishedAt: new Date().toISOString(),
    featuredImage: "/images/pests/termite.png",
    featuredImageAlt: "PCFL Pest Control Article",
    excerpt: "Write a short 1-2 sentence summary for the blog card.",
    category: "Termite Control",
    authorName: "PCFL Expert Team",
    authorRole: "Certified Pest Control Specialists",
    readTime: 4,
    featured: false,
    contentBlocks: [
      {
        id: `${id}-b1`,
        heading: "Introduction",
        body: "Write the opening section of your article here.",
        bullets: ["Key takeaway 1", "Key takeaway 2"],
        tipBox: "Add an optional expert tip box here.",
      },
    ],
  };
}

export default function AdminBlogEditor({ onSaved }: { onSaved: (msg: string) => void }) {
  const { data, upsertPost, deletePost, togglePostStatus } = useCms();
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [editing, setEditing] = useState<CmsBlogPost | null>(null);
  const [showMedia, setShowMedia] = useState(false);

  const filteredPosts = data.posts.filter((p) => {
    if (filter === "published") return p.status === "published";
    if (filter === "draft") return p.status === "draft";
    return true;
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    upsertPost({
      ...editing,
      slug: slugify(editing.slug || editing.title),
    });
    onSaved(
      `Blog post "${editing.title}" saved as ${editing.status === "published" ? "Published" : "Draft"}!`
    );
    setEditing(null);
  };

  if (editing) {
    return (
      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h2 className="text-lg font-black text-gray-900">
                Editing Article: {editing.title}
              </h2>
              <p className="text-xs text-gray-500">URL: /blog/{editing.slug}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={editing.status}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  status: e.target.value as "published" | "draft",
                })
              }
              className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                editing.status === "published"
                  ? "bg-green-50 text-green-800 border-green-300"
                  : "bg-amber-50 text-amber-800 border-amber-300"
              }`}
            >
              <option value="published">Published (Live on /blog)</option>
              <option value="draft">Draft (Hidden)</option>
            </select>
            <a
              href={`/blog/${editing.slug}?preview=true`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-700"
            >
              <Eye size={14} /> Preview
            </a>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-xl text-xs font-bold shadow"
            >
              <Save size={14} /> Save Article
            </button>
          </div>
        </div>

        {/* Metadata */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-4 shadow-sm">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Article Title
              </label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                URL Slug
              </label>
              <input
                type="text"
                required
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Category</label>
              <input
                type="text"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Author</label>
              <input
                type="text"
                value={editing.authorName}
                onChange={(e) => setEditing({ ...editing, authorName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Read Time (min)
              </label>
              <input
                type="number"
                min={1}
                value={editing.readTime}
                onChange={(e) =>
                  setEditing({ ...editing, readTime: Number(e.target.value) || 3 })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
                Featured Article
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Short Summary (Excerpt)
            </label>
            <textarea
              rows={2}
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <div className="flex items-center gap-4">
            <img
              src={editing.featuredImage}
              alt={editing.title}
              className="w-28 h-20 rounded-xl object-cover border border-gray-200"
            />
            <button
              type="button"
              onClick={() => setShowMedia(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-green-600 text-green-700 rounded-xl text-xs font-bold hover:bg-green-50"
            >
              <ImageIcon size={15} /> Change Cover Image
            </button>
          </div>
        </div>

        {/* Content Blocks */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-gray-900">
              Article Sections ({editing.contentBlocks.length})
            </h3>
            <button
              type="button"
              onClick={() =>
                setEditing({
                  ...editing,
                  contentBlocks: [
                    ...editing.contentBlocks,
                    {
                      id: `blk-${Date.now()}`,
                      heading: "New Section Heading",
                      body: "Write paragraph details here.",
                      bullets: [],
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1 bg-green-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold"
            >
              <Plus size={14} /> Add Section
            </button>
          </div>

          {editing.contentBlocks.map((blk, idx) => (
            <div
              key={blk.id}
              className="bg-white rounded-2xl p-5 border border-gray-200 space-y-3 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-green-700">
                  Section #{idx + 1}
                </span>
                {editing.contentBlocks.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        contentBlocks: editing.contentBlocks.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-red-600 p-1 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <input
                type="text"
                value={blk.heading || ""}
                onChange={(e) => {
                  const next = [...editing.contentBlocks];
                  next[idx] = { ...blk, heading: e.target.value };
                  setEditing({ ...editing, contentBlocks: next });
                }}
                placeholder="Subheading (H2)"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
              />
              <textarea
                rows={3}
                value={blk.body}
                onChange={(e) => {
                  const next = [...editing.contentBlocks];
                  next[idx] = { ...blk, body: e.target.value };
                  setEditing({ ...editing, contentBlocks: next });
                }}
                placeholder="Paragraph content"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
              <textarea
                rows={2}
                value={(blk.bullets || []).join("\n")}
                onChange={(e) => {
                  const next = [...editing.contentBlocks];
                  next[idx] = {
                    ...blk,
                    bullets: e.target.value
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  };
                  setEditing({ ...editing, contentBlocks: next });
                }}
                placeholder="Optional bullet points (one per line)"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
              />
              <input
                type="text"
                value={blk.tipBox || ""}
                onChange={(e) => {
                  const next = [...editing.contentBlocks];
                  next[idx] = { ...blk, tipBox: e.target.value };
                  setEditing({ ...editing, contentBlocks: next });
                }}
                placeholder="Optional Highlight Tip Box"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
              />
            </div>
          ))}
        </div>

        {showMedia && (
          <MediaPickerModal
            value={editing.featuredImage}
            onClose={() => setShowMedia(false)}
            onSelect={(url) => setEditing({ ...editing, featuredImage: url })}
          />
        )}
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-gray-900">
            Blog Posts Manager ({data.posts.length})
          </h2>
          <p className="text-xs text-gray-500">
            Write, edit, save drafts, or publish SEO articles to /blog.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing(createBlankPost())}
          className="inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow"
        >
          <Plus size={15} /> Write New Article
        </button>
      </div>

      <div className="flex gap-2">
        {[
          { id: "all", label: `All (${data.posts.length})` },
          {
            id: "published",
            label: `Published (${data.posts.filter((p) => p.status === "published").length})`,
          },
          {
            id: "draft",
            label: `Drafts (${data.posts.filter((p) => p.status === "draft").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as typeof filter)}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              filter === tab.id
                ? "bg-green-700 text-white shadow"
                : "bg-white text-gray-700 border border-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm divide-y divide-gray-100">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/70"
          >
            <div className="flex items-center gap-4">
              <img
                src={post.featuredImage}
                alt={post.title}
                className="w-20 h-14 rounded-xl object-cover border border-gray-200 flex-shrink-0"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-bold text-gray-900 text-sm">{post.title}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                      post.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  {post.category} · /blog/{post.slug}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  togglePostStatus(post.id);
                  onSaved(
                    `"${post.title}" moved to ${post.status === "published" ? "Draft" : "Published"}!`
                  );
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  post.status === "published"
                    ? "border-amber-300 text-amber-800 bg-amber-50"
                    : "border-green-300 text-green-800 bg-green-50"
                }`}
              >
                {post.status === "published" ? "Move to Draft" : "Publish"}
              </button>
              <a
                href={`/blog/${post.slug}?preview=true`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-200 text-gray-700"
              >
                <Eye size={13} /> Preview
              </a>
              <button
                type="button"
                onClick={() => setEditing(structuredClone(post))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-green-700 text-white"
              >
                <Edit3 size={13} /> Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  deletePost(post.id);
                  onSaved(`Deleted blog post "${post.title}".`);
                }}
                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
