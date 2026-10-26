import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(mouse.matches && !reduce.matches);
    update();
    mouse.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      mouse.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const el = cursor.current;
    if (!enabled || !el) return;
    let targetX = 0, targetY = 0, x = 0, y = 0;
    let visible = false, frame = 0, last = 0;
    const checkLabel = () => {
      const element = document.elementFromPoint(targetX, targetY)?.closest<HTMLElement>("[data-cursor]");
      const label = element?.dataset["cursor"] ?? "";
      el.dataset["labelled"] = String(Boolean(label));
      const text = el.querySelector("span");
      if (text) text.textContent = label;
    };
    const animate = (time: number) => {
      const alpha = 1 - Math.exp(-Math.min(time - last || 16, 64) / 100);
      last = time;
      x += (targetX - x) * alpha;
      y += (targetY - y) * alpha;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (visible) frame = requestAnimationFrame(animate);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        x = targetX;
        y = targetY;
        visible = true;
        last = 0;
        frame = requestAnimationFrame(animate);
      }
      el.dataset["visible"] = "true";
      checkLabel();
    };
    const hide = () => {
      visible = false;
      el.dataset["visible"] = "false";
      cancelAnimationFrame(frame);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", checkLabel, { passive: true, capture: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", checkLabel, true);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={cursor} className="site-cursor" aria-hidden="true" data-visible="false" data-labelled="false"><span /></div>;
}