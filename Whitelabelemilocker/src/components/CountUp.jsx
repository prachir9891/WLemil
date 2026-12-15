import { useEffect, useRef, useState } from "react";

export default function CountUp({ value, duration = 1800 }) {
  const element = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;
    setCount(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start;
        function tick(time) {
          start ??= time;
          const progress = Math.min((time - start) / duration, 1);
          setCount(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    observer.observe(element.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span className="counter" ref={element} aria-label={String(value)}>
      {count}
    </span>
  );
}
