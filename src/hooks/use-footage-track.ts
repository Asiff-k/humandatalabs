import { useEffect, useRef } from "react";
import { blendVelocity, wrapTrack } from "@/lib/motion";

export function useFootageTrack(reverse: boolean) {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = rowRef.current;
    const track = trackRef.current;
    if (!row || !track) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(hover: hover) and (pointer: fine)");
    let cycle = 0, position = 0, velocity = 0, frame = 0, last = 0;
    let visible = false, hovered = false, dragged = false, suppressClick = false;
    let pointer: number | null = null;
    let startX = 0, startY = 0, previousX = 0, previousTime = 0;
    const paint = () => {
      position = wrapTrack(position, cycle);
      track.style.transform = `translate3d(${-position}px,0,0)`;
    };
    const target = () => motion.matches || hovered ? 0 : (reverse ? -1 : 1) * cycle / 60;
    const tick = (time: number) => {
      frame = 0;
      const dt = Math.min((time - last) / 1000 || 0, 0.05);
      last = time;
      if (!dragged) {
        velocity = blendVelocity(velocity, target(), dt);
        position += velocity * dt;
        paint();
      }
      if (visible && !document.hidden && (dragged || Math.abs(velocity) > 0.1 || target() !== 0)) frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      if (!visible || document.hidden) { cancelAnimationFrame(frame); frame = 0; last = 0; return; }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    const resize = new ResizeObserver(() => { cycle = track.scrollWidth / 2; paint(); sync(); });
    resize.observe(track);
    const observer = new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); sync(); });
    observer.observe(row);
    const down = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      pointer = e.pointerId; dragged = false; suppressClick = false;
      startX = previousX = e.clientX; startY = e.clientY; previousTime = performance.now(); velocity = 0;
    };
    const move = (e: PointerEvent) => {
      if (pointer !== e.pointerId) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!dragged) {
        if (Math.abs(dx) < 6) return;
        if (e.pointerType === "touch" && Math.abs(dy) > Math.abs(dx)) { pointer = null; return; }
        dragged = true; suppressClick = true;
        row.setPointerCapture(e.pointerId); row.dataset.dragging = "true";
      }
      const now = performance.now();
      const delta = previousX - e.clientX;
      velocity = Math.max(-2500, Math.min(2500, delta / Math.max((now - previousTime) / 1000, 0.008)));
      position += delta; previousX = e.clientX; previousTime = now;
      paint(); sync();
    };
    const up = (e: PointerEvent) => {
      if (pointer !== e.pointerId) return;
      if (performance.now() - previousTime > 100) velocity = 0;
      pointer = null; dragged = false; row.dataset.dragging = "false";
      if (row.hasPointerCapture(e.pointerId)) row.releasePointerCapture(e.pointerId);
      sync();
    };
    const enter = () => { if (desktop.matches) { hovered = true; velocity = 0; sync(); } };
    const leave = () => { hovered = false; sync(); };
    const wheel = (e: WheelEvent) => {
      const delta = e.shiftKey ? (e.deltaX || e.deltaY) : e.deltaX;
      if (!delta || (!e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX))) return;
      e.preventDefault();
      position += delta * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? row.clientWidth : 1);
      velocity = 0; paint(); sync();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const card = track.firstElementChild;
      const stride = card ? card.getBoundingClientRect().width + 20 : 280;
      position += (e.key === "ArrowRight" ? 1 : -1) * stride;
      velocity = 0; paint(); sync();
    };
    const click = (e: MouseEvent) => { if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; } };
    const ghost = (e: DragEvent) => e.preventDefault();
    row.addEventListener("pointerdown", down); window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    row.addEventListener("pointerenter", enter); row.addEventListener("pointerleave", leave);
    row.addEventListener("wheel", wheel, { passive: false }); row.addEventListener("keydown", key);
    row.addEventListener("click", click, true); row.addEventListener("dragstart", ghost);
    document.addEventListener("visibilitychange", sync); motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect();
      row.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      row.removeEventListener("pointerenter", enter); row.removeEventListener("pointerleave", leave);
      row.removeEventListener("wheel", wheel); row.removeEventListener("keydown", key);
      row.removeEventListener("click", click, true); row.removeEventListener("dragstart", ghost);
      document.removeEventListener("visibilitychange", sync); motion.removeEventListener("change", sync);
    };
  }, [reverse]);
  return { rowRef, trackRef };
}
