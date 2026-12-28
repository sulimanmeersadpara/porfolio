"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const wrapperRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduced.matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let isHoveringInteractive = false;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible && wrapperRef.current) {
        visible = true;
        wrapperRef.current.style.opacity = "1";
      }
      const target = e.target;
      isHoveringInteractive = Boolean(
        target && target.closest("a, button, [role='button'], input, select")
      );
    };

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }
      if (ringRef.current) {
        const scale = isHoveringInteractive ? 1.55 : 1;
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = isHoveringInteractive
          ? "rgba(40, 218, 250, 0.78)"
          : "rgba(156, 107, 255, 0.45)";
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden opacity-0 transition-opacity duration-200 [@media(pointer:fine)]:block motion-reduce:hidden"
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 size-9 rounded-full border border-[#9c6bff]/45 transition-[border-color] duration-150"
        style={{ willChange: "transform" }}
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 size-1.5 rounded-full bg-[#28dafa] shadow-[0_0_10px_#28dafa]"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}
