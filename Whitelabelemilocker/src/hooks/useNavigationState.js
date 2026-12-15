import { useEffect } from "react";
export function useNavigationState(pathname) {
  useEffect(() => {
    const update = () =>
      document
        .querySelectorAll(
          "header a[href],.phonefooter a[href],.offcanvas a[href]",
        )
        .forEach((link) => {
          const active = link.getAttribute("href") === pathname;
          if (active) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.getElementById("root"), {
      childList: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, [pathname]);
}
