"use client";

import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll<HTMLElement>("#main [data-scroll-motion]");
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;

        target.classList.add("motion-entered");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -24px 0px" });

    for (const element of elements) {
      if (element.getBoundingClientRect().top >= window.innerHeight - 24) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
