import { useEffect, useRef } from "react";

export default function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;

    if (!container) return;

    const elements = [];

    // If the ref itself is a reveal element, include it
    if (
      container.classList.contains("reveal") ||
      container.classList.contains("reveal-left") ||
      container.classList.contains("reveal-right") ||
      container.classList.contains("reveal-scale")
    ) {
      elements.push(container);
    }

    // Also find any reveal elements inside the ref
    const children = container.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );

    children.forEach((element) => {
      if (!elements.includes(element)) {
        elements.push(element);
      }
    });

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");

            if (options.once !== false) {
              observer.unobserve(entry.target);
            }
          } else if (options.once === false) {
            entry.target.classList.remove("active");
          }
        });
      },
      {
        threshold: options.threshold ?? 0.15,
        rootMargin: options.rootMargin ?? "0px 0px -50px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.once]);

  return ref;
}