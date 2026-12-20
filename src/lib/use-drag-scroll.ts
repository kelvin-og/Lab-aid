import { useRef, useEffect } from "react";

/**
 * Hook to allow smooth mouse drag-to-scroll on horizontal overflow containers
 * alongside native touch swipe gestures.
 * - Disables scroll-snap temporarily during drag for 60fps tracking.
 * - Re-enables scroll-snap on mouseup so cards snap to nearest slot.
 * - Prevents accidental link clicks when dragging.
 */
export function useDragScroll<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDown = false;
    let startX = 0;
    let initialScrollLeft = 0;
    let hasMoved = false;

    const onMouseDown = (e: MouseEvent) => {
      // Only drag on primary (left) button
      if (e.button !== 0) return;
      isDown = true;
      hasMoved = false;
      startX = e.pageX - el.offsetLeft;
      initialScrollLeft = el.scrollLeft;
      // Temporarily disable scroll-snap for butter-smooth free drag
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
      el.style.cursor = "grabbing";
      el.style.userSelect = "none";
    };

    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      el.style.cursor = "";
      el.style.removeProperty("user-select");
      // Re-enable CSS scroll snap
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1.3;
      if (Math.abs(walk) > 4) {
        hasMoved = true;
      }
      el.scrollLeft = initialScrollLeft - walk;
    };

    const onClickCapture = (e: MouseEvent) => {
      if (hasMoved) {
        e.preventDefault();
        e.stopPropagation();
        hasMoved = false;
      }
    };

    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", endDrag);
    el.addEventListener("mouseleave", endDrag);
    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("click", onClickCapture, true);

    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", endDrag);
      el.removeEventListener("mouseleave", endDrag);
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  return ref;
}
