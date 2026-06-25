import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovering,  setIsHovering]  = useState(false);
  const [isClicking,  setIsClicking]  = useState(false);
  const [isVisible,   setIsVisible]   = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX   = useSpring(mouseX, { stiffness: 1200, damping: 50 });
  const dotY   = useSpring(mouseY, { stiffness: 1200, damping: 50 });
  const ringX  = useSpring(mouseX, { stiffness: 180,  damping: 24 });
  const ringY  = useSpring(mouseY, { stiffness: 180,  damping: 24 });

  const rafId = useRef<number>(0);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const INTERACTIVE = "a, button, input, textarea, select, label, [role='button'], [data-cursor-hover]";

    const move = (e: MouseEvent) => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
      if (!isVisible) setIsVisible(true);
    };

    const over = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest(INTERACTIVE)) setIsHovering(true);
    };

    const out = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!t.closest(INTERACTIVE)) setIsHovering(false);
    };

    const down = () => setIsClicking(true);
    const up   = () => setIsClicking(false);
    const leave = () => setIsVisible(false);
    const enter = () => setIsVisible(true);

    window.addEventListener("mousemove",   move, { passive: true });
    window.addEventListener("mouseover",   over, { passive: true });
    window.addEventListener("mouseout",    out,  { passive: true });
    window.addEventListener("mousedown",   down, { passive: true });
    window.addEventListener("mouseup",     up,   { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);

    return () => {
      window.removeEventListener("mousemove",  move);
      window.removeEventListener("mouseover",  over);
      window.removeEventListener("mouseout",   out);
      window.removeEventListener("mousedown",  down);
      window.removeEventListener("mouseup",    up);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
      cancelAnimationFrame(rafId.current);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice) return null;

  const ringSize = isHovering ? 44 : isClicking ? 20 : 32;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          className="rounded-full bg-white"
          animate={{
            width:  isClicking ? 6 : 5,
            height: isClicking ? 6 : 5,
          }}
          transition={{ duration: 0.1 }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          className="rounded-full border-2 border-primary"
          animate={{
            width:   ringSize,
            height:  ringSize,
            opacity: isHovering ? 0.7 : 0.5,
            backgroundColor: isHovering ? "hsl(var(--primary) / 0.12)" : "transparent",
          }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
        />
      </motion.div>
    </>
  );
}
