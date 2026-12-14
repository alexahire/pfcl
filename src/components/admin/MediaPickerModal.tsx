import { useState } from "react";
import { Image as ImageIcon, Upload, X, Check, Loader2 } from "lucide-react";
import { BUILT_IN_MEDIA } from "@/cms/seedData";
import { isSupabaseConfigured } from "@/lib/supabase";
import { uploadCmsMediaFile } from "@/cms/supabaseSync";

interface MediaPickerModalProps {
  value: string;
  onSelect: (url: string) => void;
  onClose: () => void;
}

export default function MediaPickerModal({
  value,
  onSelect,
  onClose,
}: MediaPickerModalProps) {
  const [customUrl, setCustomUrl] = useState(value || "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");

    if (isSupabaseConfigured) {
      setUploading(true);
      const res = await uploadCmsMediaFile(file);
      setUploading(false);
      if (res.url) {
        onSelect(res.url);
        onClose();
        return;
      }
      setUploadError(res.error || "Cloud upload failed");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onSelect(reader.result);
        onClose();
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-green-950 text-white">
          <div className="flex items-center gap-2 font-bold">
            <ImageIcon size={18} className="text-yellow-400" />
            <span>Select or Upload Image</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close Media Picker"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Paste Image URL or Path
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="/images/pests/termite.png or https://..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (customUrl.trim()) {
                      onSelect(customUrl.trim());
                      onClose();
                    }
                  }}
                  className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Apply
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {isSupabaseConfigured
                  ? "Upload Image to Cloud Storage (Supabase)"
                  : "Upload Image from Computer"}
              </label>
              <label className="flex items-center justify-center gap-2 border-2 border-dashed border-green-300 bg-green-50/60 hover:bg-green-50 text-green-800 rounded-lg px-4 py-2 cursor-pointer text-xs font-bold">
                {uploading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Uploading to Cloud...</span>
                  </>
                ) : (
                  <>
                    <Upload size={15} />
                    <span>Choose Image File (PNG / JPG / WebP)</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploading}
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              {uploadError && (
                <p className="text-[11px] text-red-600 mt-1 font-semibold">{uploadError}</p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-3">
              Built-in Website Media Library ({BUILT_IN_MEDIA.length} Images)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {BUILT_IN_MEDIA.map((item) => {
                const selected = value === item.url;
                return (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => {
                      onSelect(item.url);
                      onClose();
                    }}
                    className={`group relative rounded-xl overflow-hidden border-2 text-left transition-all ${
                      selected
                        ? "border-green-600 ring-2 ring-green-200"
                        : "border-gray-200 hover:border-green-400"
                    }`}
                  >
                    <div className="h-24 bg-gray-100 overflow-hidden">
                      <img
                        src={item.url}
                        alt={item.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-2 bg-white text-[11px] font-semibold text-gray-700 truncate">
                      {item.label}
                    </div>
                    {selected && (
                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center shadow">
                        <Check size={14} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
