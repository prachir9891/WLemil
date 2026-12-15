import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import staticArticles from "../data/articles.json";
import staticCaseStudies from "../data/caseStudies.json";

const SiteDataContext = createContext(null);

function formatBlogDate(value) {
  const raw = String(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const parsed = new Date(`${raw}T00:00:00Z`);
    if (!Number.isNaN(parsed.getTime())) {
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(parsed);
    }
  }
  return raw;
}

function normalizeBlog(item) {
  const slug = String(item.slug || item.id || "").replace(/^\/blog\//, "");
  return {
    ...item,
    id: String(item.id || slug),
    slug,
    href: item.href || `/blog/${slug}`,
    title: item.title || "",
    description: item.short || item.description || "",
    long: item.long || "",
    category: item.category || "EMI Locker",
    date: formatBlogDate(item.date),
    image: item.image || item.coverImage || "/assets/why-choose-us.webp",
    coverImage: item.coverImage || item.image || "/assets/why-choose-us.webp",
    author: item.author || "Aditya Gupta — Founder & CEO, Devolyt Technologies",
    tags: Array.isArray(item.tags) ? item.tags : [],
    faqs: Array.isArray(item.faqs) ? item.faqs : [],
  };
}

function normalizeRouteSlug(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  return raw.startsWith("/") ? raw : `/${raw}`;
}

function normalizeCmsRouteItem(item) {
  return {
    ...item,
    slug: normalizeRouteSlug(item.slug),
  };
}

function normalizeCaseStudy(item) {
  return {
    ...item,
    id: String(item.id || ""),
    title: item.name || item.title || "",
    description: item.description || "",
    image: item.image || "/assets/why-choose-us.webp",
    slug: item.slug || "",
    company: item.company || item.name || item.title || "",
  };
}

export function SiteDataProvider({ children }) {
  const [payload, setPayload] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const response = await fetch(`/api/site/bootstrap?_=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) return;
      const json = await response.json();
      if (json?.ok && !json.fallback) {
        setPayload(json);
      }
    } catch {
      // Keep static fallback data if backend is unavailable.
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const onFocus = () => void refresh();
    const onVisibility = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [refresh]);

  const value = useMemo(() => {
    const blogs = payload?.blogs ? payload.blogs.map(normalizeBlog) : staticArticles.map(normalizeBlog);
    const casestudies = payload?.casestudies
      ? payload.casestudies.map(normalizeCaseStudy)
      : staticCaseStudies.map(normalizeCaseStudy);

    return {
      loaded,
      hasRemote: Boolean(payload),
      pages: (payload?.pages || []).map(normalizeCmsRouteItem),
      hiddenPageSlugs: new Set((payload?.hiddenPageSlugs || []).map(normalizeRouteSlug)),
      blogs,
      hiddenBlogSlugs: new Set(payload?.hiddenBlogSlugs || []),
      categories: payload?.categories || [],
      tags: payload?.tags || [],
      faqs: payload?.faqs || null,
      faqSeo: payload?.faqSeo || {},
      casestudies,
      headerMenu: payload?.headerMenu || null,
      footerMenu: payload?.footerMenu || null,
      products: (payload?.products || []).map(normalizeCmsRouteItem),
      services: (payload?.services || []).map(normalizeCmsRouteItem),
      settings: payload?.settings || {},
      notifications: payload?.notifications || [],
      refresh,
      trackClick(slug) {
        if (!slug) return;
        fetch(`/api/site/blogs/${encodeURIComponent(slug)}/click`, { method: "POST" }).catch(() => {});
      },
      trackTraffic(kind, path, source = "Direct") {
        fetch("/api/site/traffic", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind, path, source }),
        }).catch(() => {});
      },
    };
  }, [loaded, payload, refresh]);

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error("useSiteData must be used inside SiteDataProvider");
  }
  return ctx;
}
