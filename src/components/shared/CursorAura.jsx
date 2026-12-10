import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

function CursorAura() {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(-24);
  const y = useMotionValue(-24);
  const opacity = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    function showAura(event) {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      opacity.set(1);
    }

    function hideAura() {
      opacity.set(0);
    }

    window.addEventListener("pointermove", showAura, { passive: true });
    window.addEventListener("blur", hideAura);
    document.addEventListener("mouseleave", hideAura);
    return () => {
      window.removeEventListener("pointermove", showAura);
      window.removeEventListener("blur", hideAura);
      document.removeEventListener("mouseleave", hideAura);
    };
  }, [opacity, reducedMotion, x, y]);

  return (
    <motion.span
      className="cursor-aura"
      aria-hidden="true"
      style={{ x: springX, y: springY, opacity }}
    />
  );
}

export default CursorAura;
