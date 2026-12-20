import { useState } from "react";
import { Save, KeyRound, Download, Upload, RotateCcw, Eye, EyeOff } from "lucide-react";
import { useCms } from "@/cms/CmsContext";
import type { CmsSiteSettings } from "@/cms/types";
import CommaListInput from "./CommaListInput";

export default function AdminSettingsEditor({ onSaved }: { onSaved: (msg: string) => void }) {
  const {
    data,
    updateSiteSettings,
    updateAdminCredentials,
    importCmsJson,
    resetCmsToDefaults,
  } = useCms();

  const [settings, setSettings] = useState<CmsSiteSettings>(() =>
    structuredClone(data.siteSettings)
  );
  const [loginId, setLoginId] = useState(data.adminCredentials.loginId);
  const [password, setPassword] = useState(data.adminCredentials.password);
  const [showPassword, setShowPassword] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(settings);
    onSaved("Site Settings (Header, Footer & Contact info) updated!");
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginId.trim() || password.length < 6) {
      onSaved("Password must be at least 6 characters.");
      return;
    }
    const res = await updateAdminCredentials(loginId, password);
    if (res.ok) {
      onSaved("Admin credentials updated!");
    } else {
      onSaved(res.error || "Could not update credentials.");
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pcfl-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onSaved("CMS backup JSON downloaded!");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const res = importCmsJson(reader.result);
        if (res.ok) {
          onSaved("CMS backup imported successfully!");
        } else {
          onSaved(res.error || "Import failed");
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSaveSettings}
        className="bg-white rounded-2xl p-6 border border-gray-200 space-y-5 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-xl font-black text-gray-900">
              Global Site Settings (Navbar &amp; Footer)
            </h2>
            <p className="text-xs text-gray-500">
              Changes here update the header, footer, phone links, and contact details site-wide.
            </p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow"
          >
            <Save size={16} /> Save Settings
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Brand Name</label>
            <input
              type="text"
              value={settings.brandName}
              onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Header Tagline</label>
            <input
              type="text"
              value={settings.brandTagline}
              onChange={(e) => setSettings({ ...settings, brandTagline: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number</label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              WhatsApp Number (with 91)
            </label>
            <input
              type="text"
              value={settings.whatsappNumber}
              onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Office Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Footer Description
          </label>
          <textarea
            rows={2}
            value={settings.footerDescription}
            onChange={(e) => setSettings({ ...settings, footerDescription: e.target.value })}
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Footer Areas Served (comma separated)
          </label>
          <CommaListInput
            value={settings.areasServed}
            onChange={(areasServed) => setSettings({ ...settings, areasServed })}
            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
          />
        </div>

        <div className="pt-4 border-t border-gray-100 space-y-4">
          <h3 className="font-bold text-gray-900 text-sm">
            Google Business Profile (GMB) &amp; Trustpilot Integration
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Google Business Profile (GMB) Link
              </label>
              <input
                type="url"
                value={settings.gmbProfileUrl}
                onChange={(e) =>
                  setSettings({ ...settings, gmbProfileUrl: e.target.value })
                }
                placeholder="https://maps.app.goo.gl/..."
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Google Maps Embed Iframe URL
              </label>
              <input
                type="url"
                value={settings.googleMapEmbedUrl}
                onChange={(e) =>
                  setSettings({ ...settings, googleMapEmbedUrl: e.target.value })
                }
                placeholder="https://www.google.com/maps/embed?pb=..."
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Trustpilot Profile URL (Auto-linked to domain)
              </label>
              <input
                type="url"
                value={settings.trustpilotUrl}
                onChange={(e) =>
                  setSettings({ ...settings, trustpilotUrl: e.target.value })
                }
                placeholder="https://www.trustpilot.com/review/pcfl.in"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Google Place ID (Optional — for live API reviews)
              </label>
              <input
                type="text"
                value={settings.googlePlaceId}
                onChange={(e) =>
                  setSettings({ ...settings, googlePlaceId: e.target.value })
                }
                placeholder="ChIJ..."
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Google Places API Key (Optional — for live review fetch)
              </label>
              <input
                type="text"
                value={settings.googlePlacesApiKey}
                onChange={(e) =>
                  setSettings({ ...settings, googlePlacesApiKey: e.target.value })
                }
                placeholder="AIza..."
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Trustpilot Domain
              </label>
              <input
                type="text"
                value={settings.trustpilotDomain}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    trustpilotDomain: e.target.value,
                    trustpilotUrl: `https://www.trustpilot.com/review/${e.target.value.trim()}`,
                  })
                }
                placeholder="pcfl.in"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Trustpilot Business Unit ID (Optional)
              </label>
              <input
                type="text"
                value={settings.trustpilotBusinessUnitId}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    trustpilotBusinessUnitId: e.target.value,
                  })
                }
                placeholder="Paste Trustpilot Business Unit ID once created"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm font-mono"
              />
            </div>
          </div>
        </div>
      </form>

      {/* Admin Credentials */}
      <form
        onSubmit={handleSavePassword}
        className="bg-white rounded-2xl p-6 border border-gray-200 space-y-4 shadow-sm"
      >
        <div className="flex items-center gap-2 font-black text-gray-900">
          <KeyRound size={18} className="text-green-700" />
          <h3>Admin Login Credentials</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Login ID</label>
            <input
              type="text"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className="w-full px-3.5 py-2.5 pr-10 border border-gray-300 rounded-xl text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm"
          >
            Update Credentials
          </button>
        </div>
      </form>

      {/* Backup / Restore */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div>
          <h3 className="font-black text-gray-900">CMS Backup &amp; Restore</h3>
          <p className="text-xs text-gray-500">
            Export all pages, blogs, and settings as JSON or restore defaults.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-800 border border-green-200 rounded-xl text-xs font-bold hover:bg-green-100"
          >
            <Download size={14} /> Export JSON
          </button>
          <label className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-800 border border-gray-200 rounded-xl text-xs font-bold cursor-pointer hover:bg-gray-100">
            <Upload size={14} /> Import JSON
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
          <button
            type="button"
            onClick={() => {
              resetCmsToDefaults();
              onSaved("CMS restored to initial defaults!");
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-bold hover:bg-red-100"
          >
            <RotateCcw size={14} /> Reset Defaults
          </button>
        </div>
      </div>
    </div>
  );
}
