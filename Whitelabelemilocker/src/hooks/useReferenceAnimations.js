import { useEffect } from "react";

// Match the reference's one-time section entrances as lazy routes mount.
export function useReferenceAnimations(pathname) {
  useEffect(() => {
    const observed = new WeakSet();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              entry.target.matches(".reveal") ? "show" : "in",
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -24px 0px" },
    );
    const scan = () =>
      document
        .querySelectorAll(
          ".emi-card,#why-choose-us,#case-studies,#blog-section,#cta-consult,.faq-ultra,.mv-sec,.reveal",
        )
        .forEach((element) => {
          if (!observed.has(element)) {
            observed.add(element);
            observer.observe(element);
          }
        });
    const mutations = new MutationObserver(scan);
    mutations.observe(document.getElementById("root"), {
      childList: true,
      subtree: true,
    });
    scan();
    const move = (event) => {
      if (
        matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
          .matches
      )
        return;
      const card = event.target.closest(
        ".emi-card,#why-choose-us .wcu-feature-grid li",
      );
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.transform = `rotateX(${((event.clientY - bounds.top) / bounds.height - 0.5) * -2}deg) rotateY(${((event.clientX - bounds.left) / bounds.width - 0.5) * 3}deg) translateY(0px)`;
    };
    const leave = (event) => {
      const card = event.target.closest(
        ".emi-card,#why-choose-us .wcu-feature-grid li",
      );
      if (
        card &&
        (!(event.relatedTarget instanceof Node) ||
          !card.contains(event.relatedTarget))
      )
        card.style.transform = "";
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerout", leave);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
    };
  }, [pathname]);
}
