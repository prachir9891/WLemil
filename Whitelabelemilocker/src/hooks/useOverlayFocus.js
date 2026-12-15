import { useEffect } from "react";

export function useOverlayFocus({ callOpen, drawer }) {
  useEffect(() => {
    const overlay = callOpen
      ? document.getElementById("exampleModal")
      : drawer
        ? document.getElementById(drawer)
        : null;
    if (!overlay) return;
    const previous = document.activeElement;
    const focusable = () =>
      [
        ...overlay.querySelectorAll(
          'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]',
        ),
      ].filter(
        (element) =>
          element.getClientRects().length &&
          getComputedStyle(element).visibility !== "hidden",
      );
    const frame = requestAnimationFrame(() => {
      if (!overlay.contains(document.activeElement)) focusable()[0]?.focus();
    });
    const trap = (event) => {
      if (event.key !== "Tab") return;
      const elements = focusable(),
        first = elements[0],
        last = elements.at(-1);
      if (!first) {
        event.preventDefault();
        overlay.focus();
        return;
      }
      if (!overlay.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap, true);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", trap, true);
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [callOpen, drawer]);
}
