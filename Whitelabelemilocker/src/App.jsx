import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { copyText } from "./lib/clipboard.js";
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { pages } from "./data/routes.js";
import { useSiteData } from "./context/SiteDataContext.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import CallModal from "./components/CallModal.jsx";
import { useOverlayFocus } from "./hooks/useOverlayFocus.js";
import { useNavigationState } from "./hooks/useNavigationState.js";
import { useReferenceAnimations } from "./hooks/useReferenceAnimations.js";

const DynamicBlogPost = lazy(() => import("./components/DynamicBlogPost.jsx"));
const DynamicCmsPage = lazy(() => import("./components/DynamicCmsPage.jsx"));

const aliases = {
  "/index": "/",
  "/blogs": "/blog",
  "/blog.php": "/blog",
  "/privacy": "/privacy-policy",
  "/terms": "/terms-and-conditions",
  "/terms-conditions": "/terms-and-conditions",
  "/acceptable-use": "/acceptable-use-policy",
  "/clients": "/premium-clients",
  "/case-studies": "/business-case-studies",
  "/portfolio": "/business-case-studies",
  "/choose-us": "/why-choose-us",
  "/contact-me": "/contact-us",
  "/app-development": "/white-label-emi-locker",
  "/whitelabel-emi-locker": "/white-label-emi-locker",
  "/white-label-emi-locker-app-development": "/white-label-emi-locker",
  "/mobile-emi-locker-app-development": "/white-label-emi-locker",
};

const pageTitles = new Map(
  pages.map((page) => [page.path, page.title.replaceAll("&amp;", "&")]),
);
const staticPathMap = new Map(pages.map((page) => [page.path, page.Component]));

function PageLoadingFallback() {
  return (
    <main className="page-loading" aria-busy="true" role="status">
      <span className="page-loading-indicator" aria-hidden="true" />
      <p>Loading page…</p>
    </main>
  );
}

function DynamicBlogRoute() {
  const { slug } = useParams();
  const { blogs, hiddenBlogSlugs, loaded } = useSiteData();
  if (hiddenBlogSlugs.has(slug)) {
    return <Navigate to="/blog" replace />;
  }
  const blog = blogs.find((item) => item.slug === slug);
  const StaticComponent = staticPathMap.get(`/blog/${slug}`);
  if (blog && (blog.edited || !StaticComponent)) {
    return <DynamicBlogPost blog={blog} />;
  }
  if (!loaded) {
    return <PageLoadingFallback />;
  }
  if (StaticComponent) {
    return <StaticComponent />;
  }
  return <Navigate to="/blog" replace />;
}

function DynamicCatchAllRoute() {
  const location = useLocation();
  const pathname = decodeURI(location.pathname).replace(/\/$/, "") || "/";
  const { pages: cmsPages, products, services, hiddenPageSlugs, loaded } = useSiteData();
  if (hiddenPageSlugs.has(pathname)) {
    return <Navigate to="/" replace />;
  }
  const cmsPage = cmsPages.find((item) => item.slug === pathname);
  if (cmsPage) {
    const OriginalComponent = staticPathMap.get(cmsPage.originalSlug);
    if (OriginalComponent && !cmsPage.description?.trim()) return <OriginalComponent />;
    return <DynamicCmsPage page={cmsPage} kind="Page" />;
  }
  const cmsProduct = products.find((item) => item.slug === pathname);
  if (cmsProduct) return <DynamicCmsPage page={cmsProduct} kind="Product" />;
  const cmsService = services.find((item) => item.slug === pathname);
  if (cmsService) return <DynamicCmsPage page={cmsService} kind="Service" />;
  if (!loaded) {
    return <PageLoadingFallback />;
  }
  return <Navigate to="/" replace />;
}

function StaticOrCmsRoute({ path, StaticComponent }) {
  const { pages: cmsPages, hiddenPageSlugs } = useSiteData();
  if (hiddenPageSlugs.has(path)) {
    if (path === "/") return <main><p>This page is unavailable.</p></main>;
    return <Navigate to="/" replace />;
  }
  const cmsPage = cmsPages.find((item) => item.slug === path);
  if (cmsPage && cmsPage.description && cmsPage.description.trim()) {
    return <DynamicCmsPage page={cmsPage} kind="Page" />;
  }
  return <StaticComponent />;
}

export default function App() {
  const location = useLocation(),
    navigate = useNavigate();
  const { pages: cmsPages, blogs, products, services, faqSeo, settings, trackTraffic } = useSiteData();
  const previousPath = useRef(null);
  const [callOpen, setCallOpen] = useState(false),
    [drawer, setDrawer] = useState(null);
  const pathname = decodeURI(location.pathname).replace(/\/$/, "") || "/";
  const resolvedPath = aliases[pathname] || pathname;
  useReferenceAnimations(location.pathname);
  useOverlayFocus({ callOpen, drawer });
  useNavigationState(resolvedPath);
  useEffect(() => {
    const source = previousPath.current ? "Internal navigation" : "Direct";
    previousPath.current = resolvedPath;
    trackTraffic("view", resolvedPath, source);
  }, [resolvedPath, trackTraffic]);
  useEffect(() => {
    document.body.classList.toggle("mel-theme", resolvedPath === "/pricing");
    const cmsPage =
      cmsPages.find((item) => item.slug === resolvedPath) ||
      products.find((item) => item.slug === resolvedPath) ||
      services.find((item) => item.slug === resolvedPath);
    const blogSlug = resolvedPath.startsWith("/blog/") ? resolvedPath.slice(6) : "";
    const cmsBlog = blogSlug ? blogs.find((item) => item.slug === blogSlug) : null;
    const dynamicTitle =
      cmsPage?.metaTitle ||
      cmsBlog?.metaTitle ||
      (resolvedPath === "/faqs" ? faqSeo?.title : "") ||
      pageTitles.get(resolvedPath) ||
      settings.siteName ||
      "White Label EMI Locker App Development | Devolyt Technologies";
    document.title = dynamicTitle;

    const metaDesc =
      cmsPage?.metaDescription ||
      cmsBlog?.metaDescription ||
      (resolvedPath === "/faqs" ? faqSeo?.description : "") ||
      settings.metaDescription ||
      "";
    if (metaDesc) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", metaDesc);
    }
    return () => document.body.classList.remove("mel-theme");
  }, [resolvedPath, cmsPages, products, services, blogs, faqSeo, settings]);
  useEffect(() => {
    setDrawer(null);
    setCallOpen(false);
    if (location.hash) {
      const scroll = () => {
        const target = document.getElementById(
          decodeURIComponent(location.hash.slice(1)),
        );
        if (target) {
          target.scrollIntoView();
          return true;
        }
        return false;
      };
      if (!scroll()) {
        const observer = new MutationObserver(() => {
          if (scroll()) observer.disconnect();
        });
        observer.observe(document.getElementById("root"), {
          childList: true,
          subtree: true,
        });
        return () => observer.disconnect();
      }
    } else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    for (const id of ["moreoption", "aboutoption"]) {
      const element = document.getElementById(id);
      element?.classList.toggle("show", drawer === id);
      element?.setAttribute("aria-hidden", String(drawer !== id));
      element?.setAttribute("aria-modal", String(drawer === id));
      document
        .querySelectorAll(`[aria-controls="${id}"]`)
        .forEach((button) =>
          button.setAttribute("aria-expanded", String(drawer === id)),
        );
    }
    document.body.classList.toggle(
      "clone-overlay-open",
      Boolean(drawer || callOpen),
    );
    const escape = (event) => {
      if (event.key === "Escape") {
        setDrawer(null);
        setCallOpen(false);
      }
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      document.body.classList.remove("clone-overlay-open");
    };
  }, [drawer, callOpen]);
  useEffect(() => {
    const update = () => {
      const up = document.getElementById("scrollUp");
      if (up) {
        up.style.display = window.scrollY > 300 ? "block" : "none";
        up.classList.toggle("is-visible", window.scrollY > 300);
        up.setAttribute("aria-hidden", String(window.scrollY <= 300));
      }
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  function click(event) {
    const copy = event.target.closest("[data-copy]");
    if (copy) {
      const notify = (message) => {
        const toast = document.getElementById("toastx");
        if (toast) {
          toast.textContent = message;
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 1800);
        }
      };
      copyText(copy.dataset.copy)
        .then(() => notify("Copied: " + copy.dataset.copy))
        .catch((error) => notify(error.message));
      return;
    }
    const target = event.target.closest("a,button");
    if (!target) return;
    trackTraffic("click", resolvedPath, "Website");
    if (target.matches(".premium-close-btn,.btn-close.text-reset")) {
      setDrawer(null);
      return;
    }
    const controls = target.getAttribute("aria-controls");
    if (controls === "moreoption" || controls === "aboutoption") {
      event.preventDefault();
      setDrawer((current) => (current === controls ? null : controls));
      return;
    }
    // The reference mobile contact and More buttons have no href.
    if (target.matches("a[role=button]") && !target.getAttribute("href")) {
      event.preventDefault();
      setDrawer(
        target.textContent.toLowerCase().includes("contact") ||
          target.querySelector("img[alt=Contact]")
          ? "aboutoption"
          : "moreoption",
      );
      return;
    }
    const href = target.getAttribute("href");
    if (!href) return;
    if (href === "#leadModal" || href === "#exampleModal") {
      event.preventDefault();
      setDrawer(null);
      setCallOpen(true);
      return;
    }
    if (href === "#company" || href === "#policy") {
      event.preventDefault();
      const menu = target.nextElementSibling;
      menu?.classList.toggle("show");
      target.setAttribute(
        "aria-expanded",
        String(menu?.classList.contains("show")),
      );
      return;
    }
    if (href === "#top") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href === "#case-studies") {
      event.preventDefault();
      navigate("/business-case-studies");
      return;
    }
    if (
      href.startsWith("/") &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      target.target !== "_blank"
    ) {
      event.preventDefault();
      navigate(href);
      return;
    }
  }
  async function submit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    if (!form.reportValidity()) return;
    let status = form.querySelector("[role=status]");
    if (!status) {
      status = document.createElement("p");
      status.className = "clone-form-status";
      status.setAttribute("role", "status");
      form.append(status);
    }
    const values = Object.fromEntries(new FormData(form));
    const payload = {
      name: values.name || values.footer_name1,
      email: values.email || values.footer_mail1,
      phone: values.phone || values.number || values.footer_phonenumber1,
      message: values.message || values.footer_message1,
      requirement: values.requirement,
      budget: values.budget,
      page: location.pathname,
    };
    const button = form.querySelector("[type=submit]");
    if (button) button.disabled = true;
    status.hidden = false;
    if (values.capt !== undefined && Number(values.capt) !== 9) {
      status.dataset.error = "true";
      status.textContent = "Please check the captcha answer.";
      if (button) button.disabled = false;
      return;
    }
    status.textContent = "Submitting…";
    form.setAttribute("aria-busy", "true");
    const controller = new AbortController(),
      timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/api/inquiries", {
        signal: controller.signal,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.headers.get("content-type")?.includes("application/json"))
        throw Error("Unable to send your request. Please try again.");
      const result = await response.json();
      if (!response.ok) throw Error(result.error);
      status.dataset.error = "false";
      status.textContent = result.message;
      form.reset();
    } catch (error) {
      status.dataset.error = "true";
      status.textContent =
        error.name === "AbortError"
          ? "The request took too long. Please try again."
          : error.message === "Failed to fetch"
            ? "Unable to connect. Please try again."
            : error.message;
    } finally {
      clearTimeout(timeout);
      form.setAttribute("aria-busy", "false");
      if (button) button.disabled = false;
    }
  }
  return (
    <div
      className="app-root"
      onClick={click}
      onKeyDown={(event) => {
        const control = event.target.closest("a[role=button]");
        if (control && (event.key === " " || event.key === "Enter")) {
          event.preventDefault();
          control.click();
        }
      }}
      onSubmit={submit}
      onError={(event) => {
        const image = event.target;
        if (
          image instanceof HTMLImageElement &&
          image.closest(".cs-grid") &&
          image.dataset.fallbackApplied !== "true"
        ) {
          image.dataset.fallbackApplied = "true";
          image.src = "/assets/why-choose-us.webp";
        }
      }}
    >
      <SiteHeader />
      <Suspense
        fallback={
          <main className="page-loading" aria-busy="true" role="status">
            <span className="page-loading-indicator" aria-hidden="true" />
            <p>Loading page…</p>
          </main>
        }
      >
        <Routes>
          {pages
            .filter(({ path }) => !path.startsWith("/blog/"))
            .map(({ path, Component }) => (
              <Route
                key={path}
                path={path}
                element={<StaticOrCmsRoute path={path} StaticComponent={Component} />}
              />
            ))}
          <Route path="/blog/:slug" element={<DynamicBlogRoute />} />
          {Object.entries(aliases).map(([source, target]) => (
            <Route
              key={source}
              path={source}
              element={<Navigate to={target} replace />}
            />
          ))}
          <Route path="*" element={<DynamicCatchAllRoute />} />
        </Routes>
      </Suspense>
      <SiteFooter />
      {drawer && (
        <div className="clone-backdrop" onClick={() => setDrawer(null)} />
      )}
      {callOpen && <CallModal onClose={() => setCallOpen(false)} />}
    </div>
  );
}
