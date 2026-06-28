"use client";

import { useEffect, useRef } from "react";

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(threshold: number = 0.1) {
  const revealRef = useRef<T>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            // Optional: observer.unobserve(entry.target) if we only want it to reveal once
          }
        });
      },
      { threshold }
    );

    const currentRef = revealRef.current;
    if (currentRef) {
      const els = currentRef.querySelectorAll(".reveal");
      els.forEach((el) => observer.observe(el));
    }

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  return revealRef;
}
