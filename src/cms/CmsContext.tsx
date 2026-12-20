import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { INITIAL_CMS_DATA } from "./seedData";
import {
  deleteCloudPage,
  deleteCloudPost,
  fetchCloudCmsData,
  saveCloudGlobal,
  seedCloudDatabase,
  upsertCloudPage,
  upsertCloudPost,
} from "./supabaseSync";
import type {
  CmsBlogPost,
  CmsHomePage,
  CmsPage,
  CmsSiteSettings,
  CmsStoreData,
} from "./types";

const CMS_STORAGE_KEY = "pcfl_cms_data_v1";
const ADMIN_SESSION_KEY = "pcfl_admin_auth_v1";

function loadStoredData(): CmsStoreData {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return INITIAL_CMS_DATA;
    const parsed = JSON.parse(raw) as Partial<CmsStoreData>;
    const mergedHome = { ...INITIAL_CMS_DATA.homePage, ...(parsed.homePage || {}) };
    if (mergedHome.heroTitle === "Best Pest Control Service in Dewas, Indore & Bhopal") {
      mergedHome.heroTitle = INITIAL_CMS_DATA.homePage.heroTitle;
    }
    if (
      mergedHome.seoTitle ===
      "Best Pest Control Service in Dewas, Indore & Bhopal | Government Approved Company"
    ) {
      mergedHome.seoTitle = INITIAL_CMS_DATA.homePage.seoTitle;
    }
    if (
      mergedHome.testimonialsSubtitle ===
      "5000+ satisfied customers trust PCFL Pest Control across India"
    ) {
      mergedHome.testimonialsBadge = INITIAL_CMS_DATA.homePage.testimonialsBadge;
      mergedHome.testimonialsTitle = INITIAL_CMS_DATA.homePage.testimonialsTitle;
      mergedHome.testimonialsSubtitle = INITIAL_CMS_DATA.homePage.testimonialsSubtitle;
    }
    const mergedSettings = {
      ...INITIAL_CMS_DATA.siteSettings,
      ...(parsed.siteSettings || {}),
    };
    if (
      mergedSettings.gmbProfileUrl ===
      "https://www.google.com/maps/place/0x39631960988b3d6f:0x48a3d011210ee383"
    ) {
      mergedSettings.gmbProfileUrl = INITIAL_CMS_DATA.siteSettings.gmbProfileUrl;
    }
    if (!mergedSettings.googleMapEmbedUrl) {
      mergedSettings.googleMapEmbedUrl =
        INITIAL_CMS_DATA.siteSettings.googleMapEmbedUrl;
    }

    const storedPages = Array.isArray(parsed.pages) ? parsed.pages : [];
    const existingSlugs = new Set(storedPages.map((p) => p.slug));
    const missingSeedPages = INITIAL_CMS_DATA.pages.filter(
      (seedPage) => !existingSlugs.has(seedPage.slug)
    );
    const mergedPages = [...storedPages, ...missingSeedPages].sort(
      (a, b) => a.navOrder - b.navOrder
    );

    return {
      homePage: mergedHome,
      siteSettings: mergedSettings,
      pages: mergedPages,
      posts: Array.isArray(parsed.posts) ? parsed.posts : INITIAL_CMS_DATA.posts,
      adminCredentials: parsed.adminCredentials?.loginId
        ? parsed.adminCredentials
        : INITIAL_CMS_DATA.adminCredentials,
    };
  } catch {
    return INITIAL_CMS_DATA;
  }
}

interface CmsContextValue {
  data: CmsStoreData;
  isAdminAuthenticated: boolean;
  isCloudMode: boolean;
  isLoadingCloud: boolean;
  cloudNeedsSeed: boolean;
  syncError: string | null;
  login: (loginId: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshFromCloud: () => Promise<void>;
  seedAllToCloud: () => Promise<{ ok: boolean; error?: string }>;
  updateHomePage: (homePage: CmsHomePage) => void;
  updateSiteSettings: (siteSettings: CmsSiteSettings) => void;
  upsertPage: (page: CmsPage) => void;
  deletePage: (id: string) => void;
  togglePageStatus: (id: string) => void;
  upsertPost: (post: CmsBlogPost) => void;
  deletePost: (id: string) => void;
  togglePostStatus: (id: string) => void;
  updateAdminCredentials: (
    loginId: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  importCmsJson: (jsonText: string) => { ok: boolean; error?: string };
  resetCmsToDefaults: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<CmsStoreData>(() =>
    isSupabaseConfigured ? INITIAL_CMS_DATA : loadStoredData()
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    if (isSupabaseConfigured) return false;
    try {
      return localStorage.getItem(ADMIN_SESSION_KEY) === "authenticated";
    } catch {
      return false;
    }
  });
  const [isLoadingCloud, setIsLoadingCloud] = useState<boolean>(isSupabaseConfigured);
  const [cloudNeedsSeed, setCloudNeedsSeed] = useState<boolean>(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const hasLoadedCloudRef = useRef(false);

  const refreshFromCloud = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    // Only the first cloud load blocks public rendering (no stale seed
    // flash). Later refreshes update in place without blanking the page.
    if (!hasLoadedCloudRef.current) setIsLoadingCloud(true);
    const cloud = await fetchCloudCmsData();
    if (cloud) {
      setCloudNeedsSeed(cloud.isEmptyDb);
      if (!cloud.isEmptyDb) {
        setData((prev) => ({
          ...prev,
          homePage: cloud.homePage
            ? { ...INITIAL_CMS_DATA.homePage, ...cloud.homePage }
            : prev.homePage,
          siteSettings: cloud.siteSettings
            ? { ...INITIAL_CMS_DATA.siteSettings, ...cloud.siteSettings }
            : prev.siteSettings,
          // Cloud is the source of truth once it has rows. Seed pages/posts
          // must NOT be merged back in: that resurrected deleted/draft seed
          // pages (e.g. removed city pages) on every load.
          pages: cloud.pages.length > 0 ? cloud.pages : prev.pages,
          posts: cloud.posts.length > 0 ? cloud.posts : prev.posts,
        }));
      }
      setSyncError(null);
    }
    hasLoadedCloudRef.current = true;
    setIsLoadingCloud(false);
  }, []);

  // Safety net: never block rendering forever if the cloud fetch hangs.
  // After the timeout the (now MP-only, status-correct) seed is shown.
  useEffect(() => {
    if (!isLoadingCloud) return;
    const timer = window.setTimeout(() => {
      hasLoadedCloudRef.current = true;
      setIsLoadingCloud(false);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [isLoadingCloud]);

  // Initialize Supabase Auth & fetch initial cloud data
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let mounted = true;

    supabase.auth.getSession().then(({ data: sessionData }) => {
      if (!mounted) return;
      setIsAdminAuthenticated(Boolean(sessionData.session));
      refreshFromCloud();
    });

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setIsAdminAuthenticated(Boolean(session));
      refreshFromCloud();
    });

    return () => {
      mounted = false;
      authSub.subscription.unsubscribe();
    };
  }, [refreshFromCloud]);

  // Persist local cache only when running in local mode
  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn("[CMS] Could not persist to localStorage:", err);
    }
  }, [data]);

  const login = useCallback(
    async (loginId: string, password: string) => {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email: loginId.trim(),
          password,
        });
        if (error) {
          return { ok: false, error: error.message };
        }
        setIsAdminAuthenticated(true);
        await refreshFromCloud();
        return { ok: true };
      }

      const normalized = loginId.trim().toLowerCase();
      const target = data.adminCredentials.loginId.trim().toLowerCase();
      const matchesId = normalized === target || normalized === "admin";
      const matchesPass = password === data.adminCredentials.password;
      if (matchesId && matchesPass) {
        setIsAdminAuthenticated(true);
        try {
          localStorage.setItem(ADMIN_SESSION_KEY, "authenticated");
        } catch {
          // ignore
        }
        return { ok: true };
      }
      return { ok: false, error: "Invalid Login ID or Password." };
    },
    [data.adminCredentials, refreshFromCloud]
  );

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setIsAdminAuthenticated(false);
    try {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  }, []);

  const seedAllToCloud = useCallback(async () => {
    const err = await seedCloudDatabase(data);
    if (err) {
      setSyncError(err);
      return { ok: false, error: err };
    }
    setCloudNeedsSeed(false);
    setSyncError(null);
    await refreshFromCloud();
    return { ok: true };
  }, [data, refreshFromCloud]);

  const updateHomePage = useCallback((homePage: CmsHomePage) => {
    setData((prev) => ({ ...prev, homePage }));
    saveCloudGlobal("homePage", homePage).then((err) => {
      if (err) setSyncError(err);
    });
  }, []);

  const updateSiteSettings = useCallback((siteSettings: CmsSiteSettings) => {
    setData((prev) => ({ ...prev, siteSettings }));
    saveCloudGlobal("siteSettings", siteSettings).then((err) => {
      if (err) setSyncError(err);
    });
  }, []);

  const upsertPage = useCallback((page: CmsPage) => {
    setData((prev) => {
      const exists = prev.pages.some((p) => p.id === page.id);
      const nextPages = exists
        ? prev.pages.map((p) => (p.id === page.id ? page : p))
        : [page, ...prev.pages];
      return { ...prev, pages: nextPages };
    });
    upsertCloudPage(page).then((err) => {
      if (err) setSyncError(err);
    });
  }, []);

  const deletePage = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.filter((p) => p.id !== id),
    }));
    deleteCloudPage(id).then((err) => {
      if (err) setSyncError(err);
    });
  }, []);

  const togglePageStatus = useCallback((id: string) => {
    let updatedPage: CmsPage | null = null;
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((p) => {
        if (p.id !== id) return p;
        updatedPage = {
          ...p,
          status: p.status === "published" ? "draft" : "published",
          updatedAt: new Date().toISOString(),
        };
        return updatedPage;
      }),
    }));
    if (updatedPage) {
      upsertCloudPage(updatedPage).then((err) => {
        if (err) setSyncError(err);
      });
    }
  }, []);

  const upsertPost = useCallback((post: CmsBlogPost) => {
    setData((prev) => {
      const exists = prev.posts.some((p) => p.id === post.id);
      const nextPosts = exists
        ? prev.posts.map((p) => (p.id === post.id ? post : p))
        : [post, ...prev.posts];
      return { ...prev, posts: nextPosts };
    });
    upsertCloudPost(post).then((err) => {
      if (err) setSyncError(err);
    });
  }, []);

  const deletePost = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== id),
    }));
    deleteCloudPost(id).then((err) => {
      if (err) setSyncError(err);
    });
  }, []);

  const togglePostStatus = useCallback((id: string) => {
    let updatedPost: CmsBlogPost | null = null;
    setData((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => {
        if (p.id !== id) return p;
        updatedPost = {
          ...p,
          status: p.status === "published" ? "draft" : "published",
        };
        return updatedPost;
      }),
    }));
    if (updatedPost) {
      upsertCloudPost(updatedPost).then((err) => {
        if (err) setSyncError(err);
      });
    }
  }, []);

  const updateAdminCredentials = useCallback(async (loginId: string, password: string) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) return { ok: false, error: error.message };
      return { ok: true };
    }
    setData((prev) => ({
      ...prev,
      adminCredentials: { loginId: loginId.trim(), password },
    }));
    return { ok: true };
  }, []);

  const importCmsJson = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<CmsStoreData>;
      if (!parsed.homePage || !Array.isArray(parsed.pages) || !Array.isArray(parsed.posts)) {
        return { ok: false, error: "Invalid CMS JSON backup format." };
      }
      const nextData: CmsStoreData = {
        homePage: { ...INITIAL_CMS_DATA.homePage, ...parsed.homePage },
        siteSettings: { ...INITIAL_CMS_DATA.siteSettings, ...(parsed.siteSettings || {}) },
        pages: parsed.pages,
        posts: parsed.posts,
        adminCredentials: parsed.adminCredentials?.loginId
          ? parsed.adminCredentials
          : INITIAL_CMS_DATA.adminCredentials,
      };
      setData(nextData);
      if (isSupabaseConfigured) {
        seedCloudDatabase(nextData).then((err) => {
          if (err) setSyncError(err);
        });
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Could not parse JSON file." };
    }
  }, []);

  const resetCmsToDefaults = useCallback(() => {
    setData(INITIAL_CMS_DATA);
    try {
      localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // ignore
    }
    if (isSupabaseConfigured) {
      seedCloudDatabase(INITIAL_CMS_DATA).then((err) => {
        if (err) setSyncError(err);
      });
    }
  }, []);

  return (
    <CmsContext.Provider
      value={{
        data,
        isAdminAuthenticated,
        isCloudMode: isSupabaseConfigured,
        isLoadingCloud,
        cloudNeedsSeed,
        syncError,
        login,
        logout,
        refreshFromCloud,
        seedAllToCloud,
        updateHomePage,
        updateSiteSettings,
        upsertPage,
        deletePage,
        togglePageStatus,
        upsertPost,
        deletePost,
        togglePostStatus,
        updateAdminCredentials,
        importCmsJson,
        resetCmsToDefaults,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used within CmsProvider");
  }
  return ctx;
}
