import { useEffect, useState } from "react";

export function useActiveSection(navItems) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);
    let frame = 0;
    const updateActiveSection = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const marker = Math.min(window.innerHeight * 0.3, 220);
        const current = sections
          .filter((section) => section.getBoundingClientRect().top <= marker)
          .at(-1);
        setActiveSection(current?.id ?? "");
      });
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [navItems]);

  return activeSection;
}
