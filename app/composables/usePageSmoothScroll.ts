import { onMounted, onUnmounted } from "vue";

export function usePageSmoothScroll() {
  let frame = 0;
  let target = 0;
  let current = 0;
  let previousTime = 0;
  let lastWritten = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
  }

  function tick(time: number) {
    const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16.7;
    previousTime = time;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    target = Math.min(max, Math.max(0, target));
    current += (target - current) * (1 - Math.pow(0.95, elapsed / 16.7));
    const done = Math.abs(target - current) < 0.5;
    if (done) current = target;
    window.scrollTo({ top: current, behavior: "instant" });
    lastWritten = window.scrollY;
    if (done) stop();
    else frame = requestAnimationFrame(tick);
  }

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || event.shiftKey || !event.cancelable || !event.deltaY ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        getComputedStyle(document.documentElement).overflowY === "hidden" ||
        document.querySelector(".page-loader, .project-modal")) {
      stop();
      return;
    }

    // Leave independently scrollable controls and panels to the browser.
    for (let node = event.target instanceof Element ? event.target : null;
      node && node !== document.body && node !== document.documentElement;
      node = node.parentElement) {
      const overflow = getComputedStyle(node).overflowY;
      if (/(auto|scroll)/.test(overflow) && node.scrollHeight > node.clientHeight) {
        stop();
        return;
      }
    }

    event.preventDefault();
    if (!frame) current = target = window.scrollY;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    target = Math.min(max, Math.max(0, target + event.deltaY * unit * 0.85));
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function onScroll() {
    if (frame && Math.abs(window.scrollY - lastWritten) > 2) stop();
  }

  onMounted(() => {
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("keydown", stop);
    window.addEventListener("touchstart", stop, { passive: true });
  });
  onUnmounted(() => {
    stop();
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointerdown", stop);
    window.removeEventListener("keydown", stop);
    window.removeEventListener("touchstart", stop);
  });
}
