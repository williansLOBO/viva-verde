import { afterEach, describe, expect, it, vi } from "vitest";
import { initAnimatedCounters } from "../lib/animated-counters";

afterEach(() => { vi.unstubAllGlobals(); document.body.innerHTML = ""; });

function setup(reducedMotion = false) {
  let notify: IntersectionObserverCallback | undefined;
  let nextFrame: FrameRequestCallback | undefined;
  const disconnect = vi.fn();
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { notify = callback; }
    observe() {}
    disconnect = disconnect;
  });
  vi.stubGlobal("matchMedia", () => ({ matches: reducedMotion, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { nextFrame = callback; return 1; });
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  const section = document.createElement("section");
  section.innerHTML = '<span data-counter-value="10"></span><span data-counter-value="11"></span><span data-counter-value="2"></span><span data-counter-value="1.1" data-counter-decimals="1"></span>';
  document.body.append(section);
  const cleanup = initAnimatedCounters(section);
  return {
    section, cleanup, disconnect,
    values: () => Array.from(section.children, child => child.textContent),
    visibility: (visible: boolean) => notify?.([{ isIntersecting: visible } as IntersectionObserverEntry], {} as IntersectionObserver),
    frame: (time: number) => nextFrame?.(time),
  };
}

describe("Animated statistics", () => {
  it("stays at zero until the section enters the viewport", () => {
    const counter = setup();
    expect(counter.values()).toEqual(["0", "0", "0", "0,0"]);
    counter.visibility(false);
    expect(counter.section.dataset['counterState']).toBeUndefined();
    counter.cleanup();
  });

  it("progresses smoothly and stops at exactly 10, 11, 2 and 1.1", () => {
    const counter = setup();
    counter.visibility(true);
    counter.frame(0);
    counter.frame(1100);
    expect(counter.values()).toEqual(["8", "9", "1", "0,9"]);
    counter.frame(2200);
    expect(counter.values()).toEqual(["10", "11", "2", "1,1"]);
    expect(counter.section.dataset['counterState']).toBe("complete");
    counter.cleanup();
  });

  it("never restarts after scrolling away and back", () => {
    const counter = setup();
    counter.visibility(true);
    counter.frame(0);
    counter.frame(2200);
    counter.visibility(false);
    counter.visibility(true);
    expect(counter.values()).toEqual(["10", "11", "2", "1,1"]);
    expect(counter.section.dataset['counterState']).toBe("complete");
    expect(counter.disconnect).toHaveBeenCalled();
    counter.cleanup();
  });

  it("shows the final values without animation for reduced motion", () => {
    const counter = setup(true);
    counter.visibility(true);
    expect(counter.values()).toEqual(["10", "11", "2", "1,1"]);
    expect(counter.section.dataset['counterState']).toBe("complete");
    counter.cleanup();
  });
});