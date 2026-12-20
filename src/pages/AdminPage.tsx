import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  LayoutDashboard,
  Home as HomeIcon,
  FileText,
  Layers,
  Settings,
  LogOut,
  ExternalLink,
  CheckCircle2,
  MapPin,
  Cloud,
  CloudOff,
  RefreshCw,
} from "lucide-react";
import { useCms } from "@/cms/CmsContext";
import AdminHomeEditor from "@/components/admin/AdminHomeEditor";
import AdminPagesEditor from "@/components/admin/AdminPagesEditor";
import AdminBlogEditor from "@/components/admin/AdminBlogEditor";
import AdminSettingsEditor from "@/components/admin/AdminSettingsEditor";

type AdminTab = "overview" | "home" | "pages" | "blog" | "settings";

export default function AdminPage() {
  const {
    data,
    isAdminAuthenticated,
    isCloudMode,
    cloudNeedsSeed,
    syncError,
    login,
    logout,
    seedAllToCloud,
    refreshFromCloud,
  } = useCms();
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setLoginError("");
    const res = await login(loginId, password);
    setSigningIn(false);
    if (!res.ok) {
      setLoginError(res.error || "Invalid Login ID or Password. Please try again.");
    }
  };

  const handleSeedCloud = async () => {
    setSeeding(true);
    const res = await seedAllToCloud();
    setSeeding(false);
    if (res.ok) {
      notify("All pages, blogs & Home content synced to Supabase Database!");
    } else {
      notify(res.error || "Failed to sync to Supabase.");
    }
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-950 via-green-900 to-slate-900 flex items-center justify-center p-4">
        <Helmet>
          <title>Admin Login | PCFL Pest Control CMS</title>
        </Helmet>

        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-green-100">
          <div className="bg-green-900 text-white p-7 text-center">
            <div className="w-14 h-14 rounded-2xl bg-yellow-400 text-green-950 flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Shield size={28} />
            </div>
            <h1 className="text-2xl font-black">PCFL Admin CMS</h1>
            <p className="text-green-200 text-xs mt-1">
              Sign in to manage Home Page, Location Pages, Drafts &amp; Blogs
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-7 space-y-5">
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-3 rounded-xl">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Admin Login ID / Email
              </label>
              <input
                type="text"
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="admin@pcfl.in"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 pr-11 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white font-black py-3.5 rounded-xl text-sm shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              <Lock size={16} />
              {signingIn ? "Signing In..." : "Login to Admin Dashboard"}
            </button>

            <div className="text-center pt-2">
              <Link
                to="/"
                className="text-xs font-semibold text-gray-500 hover:text-green-700"
              >
                ← Back to Public Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const publishedPages = data.pages.filter((p) => p.status === "published");
  const draftPages = data.pages.filter((p) => p.status === "draft");
  const publishedPosts = data.posts.filter((p) => p.status === "published");
  const draftPosts = data.posts.filter((p) => p.status === "draft");

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: "overview", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { id: "home", label: "Home Page CMS", icon: <HomeIcon size={18} /> },
    { id: "pages", label: "Location & Pages", icon: <Layers size={18} /> },
    { id: "blog", label: "Blog Articles", icon: <FileText size={18} /> },
    { id: "settings", label: "Site Settings", icon: <Settings size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      <Helmet>
        <title>Admin Dashboard | PCFL Pest Control CMS</title>
      </Helmet>

      {/* Sidebar */}
      <aside className="lg:w-64 bg-green-950 text-white flex-shrink-0 flex flex-col">
        <div className="p-6 border-b border-green-900 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-400 text-green-950 flex items-center justify-center font-black">
            <Shield size={20} />
          </div>
          <div>
            <div className="font-black text-base leading-tight">PCFL CMS</div>
            <div className="text-[11px] text-green-300">Admin Dashboard</div>
          </div>
        </div>

        <nav className="p-4 flex-1 flex lg:flex-col gap-1.5 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${
                activeTab === item.id
                  ? "bg-yellow-400 text-green-950 shadow"
                  : "text-green-100 hover:bg-green-900"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-green-900 flex lg:flex-col gap-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-2 bg-green-800 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold"
          >
            <ExternalLink size={14} /> View Live Site
          </Link>
          <button
            onClick={logout}
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-red-600/80 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-colors"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-green-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-green-700 flex items-center gap-2.5 text-sm font-bold">
            <CheckCircle2 size={18} className="text-yellow-400" />
            <span>{toast}</span>
          </div>
        )}

        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Cloud Database Connection Status Banner */}
            {isCloudMode ? (
              <div
                className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm ${
                  cloudNeedsSeed
                    ? "bg-amber-50 border-amber-300 text-amber-950"
                    : "bg-emerald-50 border-emerald-200 text-emerald-950"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Cloud
                    size={22}
                    className={
                      cloudNeedsSeed
                        ? "text-amber-600 flex-shrink-0 mt-0.5"
                        : "text-emerald-700 flex-shrink-0 mt-0.5"
                    }
                  />
                  <div>
                    <div className="font-black text-sm">
                      {cloudNeedsSeed
                        ? "Supabase Connected — Sync Initial Pages to Database"
                        : "Supabase Cloud Database Active (Live for All Users)"}
                    </div>
                    <p className="text-xs opacity-85 mt-0.5">
                      {cloudNeedsSeed
                        ? "Your Supabase tables are ready but empty. Click 'Sync Initial Pages' once to push all Madhya Pradesh pages, drafts, blogs & Home content to the cloud."
                        : "Every publish, edit, and image upload saves directly to PostgreSQL and is immediately visible to all visitors and Google."}
                    </p>
                    {syncError && (
                      <p className="text-xs font-bold text-red-700 mt-1">
                        Sync Error: {syncError}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 flex-shrink-0">
                  <button
                    type="button"
                    disabled={seeding}
                    onClick={handleSeedCloud}
                    className="inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white px-4 py-2 rounded-xl text-xs font-bold shadow"
                  >
                    <RefreshCw size={14} className={seeding ? "animate-spin" : ""} />
                    {cloudNeedsSeed ? "Sync Initial Pages" : "Push Defaults to Cloud"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      refreshFromCloud();
                      notify("Refreshed latest data from Supabase.");
                    }}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 px-3.5 py-2 rounded-xl text-xs font-bold"
                  >
                    Refresh
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl p-5 border bg-amber-50 border-amber-300 text-amber-950 flex items-start gap-3 shadow-sm">
                <CloudOff size={20} className="text-amber-700 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-black text-sm">
                    Local Browser Preview Mode (Database Not Connected Yet)
                  </div>
                  <p className="text-xs text-amber-900 mt-0.5">
                    Edits made right now are saved in this browser only. To make published pages visible globally to all users &amp; Google, add{" "}
                    <code className="bg-amber-200/70 px-1 rounded">VITE_SUPABASE_URL</code> and{" "}
                    <code className="bg-amber-200/70 px-1 rounded">VITE_SUPABASE_ANON_KEY</code>{" "}
                    in Netlify Environment Variables (see{" "}
                    <code className="bg-amber-200/70 px-1 rounded">DEVELOPER_SETUP.md</code>).
                  </p>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h1 className="text-2xl font-black text-gray-900 mb-1">
                Welcome to PCFL Website Admin Panel
              </h1>
              <p className="text-sm text-gray-600">
                Manage your Home Page content, Madhya Pradesh location pages, draft pages, and blog articles from one place.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
                <div className="text-xs font-bold text-gray-500 uppercase">
                  Published Pages
                </div>
                <div className="text-3xl font-black text-green-700 mt-1">
                  {publishedPages.length}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Madhya Pradesh cities (Dewas, Indore, Bhopal, Ujjain, Shajapur)
                </div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
                <div className="text-xs font-bold text-gray-500 uppercase">
                  Draft Pages
                </div>
                <div className="text-3xl font-black text-amber-600 mt-1">
                  {draftPages.length}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Madhya Pradesh draft pages ready to edit &amp; publish
                </div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
                <div className="text-xs font-bold text-gray-500 uppercase">
                  Published Blogs
                </div>
                <div className="text-3xl font-black text-green-700 mt-1">
                  {publishedPosts.length}
                </div>
                <div className="text-xs text-gray-500 mt-1">Live on /blog</div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
                <div className="text-xs font-bold text-gray-500 uppercase">
                  Draft Blogs
                </div>
                <div className="text-3xl font-black text-amber-600 mt-1">
                  {draftPosts.length}
                </div>
                <div className="text-xs text-gray-500 mt-1">Saved in draft</div>
              </div>
            </div>

            {/* Quick Location Overview */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-black text-gray-900">All Location Pages ({data.pages.length})</h2>
                  <button
                    onClick={() => setActiveTab("pages")}
                    className="text-xs font-bold text-green-700 hover:underline"
                  >
                    Manage All Pages →
                  </button>
                </div>
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                  {data.pages.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100"
                    >
                      <div className="flex items-center gap-2.5">
                        <MapPin size={15} className="text-green-700" />
                        <div>
                          <div className="text-sm font-bold text-gray-900">{p.title}</div>
                          <div className="text-[11px] text-gray-500 font-mono">
                            /{p.slug}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                          p.status === "published"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-4">
                <h2 className="font-black text-gray-900">Quick Actions</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => setActiveTab("home")}
                    className="p-4 rounded-xl bg-green-50 border border-green-200 text-left hover:bg-green-100 transition-colors"
                  >
                    <div className="font-bold text-green-900 text-sm">Edit Home Page</div>
                    <div className="text-xs text-green-700 mt-1">
                      Update texts, hero, slider &amp; reviews
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab("pages")}
                    className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-left hover:bg-amber-100 transition-colors"
                  >
                    <div className="font-bold text-amber-900 text-sm">
                      Review Draft Pages
                    </div>
                    <div className="text-xs text-amber-800 mt-1">
                      Edit &amp; publish Madhya Pradesh draft pages
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab("blog")}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left hover:bg-slate-100 transition-colors"
                  >
                    <div className="font-bold text-slate-900 text-sm">Write New Blog</div>
                    <div className="text-xs text-slate-600 mt-1">
                      Publish articles to /blog
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab("settings")}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left hover:bg-slate-100 transition-colors"
                  >
                    <div className="font-bold text-slate-900 text-sm">
                      Phone &amp; Password
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      Update contact info &amp; credentials
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "home" && <AdminHomeEditor onSaved={notify} />}
        {activeTab === "pages" && <AdminPagesEditor onSaved={notify} />}
        {activeTab === "blog" && <AdminBlogEditor onSaved={notify} />}
        {activeTab === "settings" && <AdminSettingsEditor onSaved={notify} />}
      </main>
    </div>
  );
}
