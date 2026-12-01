/** Shared DOM controller for the React page and the standalone HTML export. */
export function initAnimatedCounters(section: HTMLElement): () => void {
  const counters = Array.from(section.querySelectorAll<HTMLElement>("[data-counter-value]"));
  let started = false;
  let frame = 0;
  const duration = 2200;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function render(progress: number) {
    const eased = 1 - Math.pow(1 - progress, 3);
    counters.forEach((counter) => {
      const target = Number(counter.dataset['counterValue']);
      const decimals = Number(counter.dataset['counterDecimals'] ?? 0);
      const scale = 10 ** decimals;
      const value = progress === 1 ? target : Math.floor(target * eased * scale) / scale;
      counter.textContent = value.toLocaleString("pt-BR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    });
  }

  render(0);
  const finish = () => {
    window.cancelAnimationFrame(frame);
    render(1);
    section.dataset['counterState'] = "complete";
  };
  const onMotionChange = () => { if (motion.matches && started) finish(); };
  motion.addEventListener("change", onMotionChange);

  function start() {
    if (started) return;
    started = true;
    section.dataset['counterState'] = "running";
    if (motion.matches) { finish(); return; }
    let startTime: number | undefined;
    const tick = (time: number) => {
      startTime ??= time;
      const progress = Math.min((time - startTime) / duration, 1);
      render(progress);
      if (progress < 1) frame = window.requestAnimationFrame(tick);
      else section.dataset['counterState'] = "complete";
    };
    frame = window.requestAnimationFrame(tick);
  }

  const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      start();
      observer?.disconnect();
    }
  }, { threshold: 0.15 });
  if (observer) observer.observe(section);
  else { started = true; finish(); }

  return () => {
    observer?.disconnect();
    window.cancelAnimationFrame(frame);
    motion.removeEventListener("change", onMotionChange);
  };
}