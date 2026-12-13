"use client";

import { useEffect } from "react";

const NAVBAR_HEIGHT = 64;
const IDLE_SETTLE_MS = 220;
const MIN_SEAM_TRIGGER_PX = 64;
const TALL_SECTION_GUARD_PX = 40;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface SectionMetric {
  snapTop: number;
  height: number;
}

function getSectionMetrics(): SectionMetric[] {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("main section.snap-start")
  ).filter((section) => section.offsetParent !== null);

  return sections.map((section, idx) => {
    const rect = section.getBoundingClientRect();
    const snapTop =
      idx === 0
        ? 0
        : Math.max(0, Math.round(rect.top + window.scrollY - NAVBAR_HEIGHT));
    return {
      snapTop,
      height: Math.round(rect.height),
    };
  });
}

export function SmoothSectionSnap() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let rafId: number | null = null;
    let settleTimer: number | null = null;
    let isPointerOrTouchDown = false;
    let isGliding = false;
    let lastGlideY = window.scrollY;
    let prevSampleY = window.scrollY;
    let gestureOriginY = window.scrollY;
    let lastStepDir: 1 | -1 | 0 = 0;
    let hasActiveGesture = false;
    let ignoreTrailingScrollUntil = 0;

    const clearSettleTimer = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    const resetGestureTracking = (y = window.scrollY) => {
      hasActiveGesture = false;
      prevSampleY = y;
      gestureOriginY = y;
      lastStepDir = 0;
    };

    const cancelGlide = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      isGliding = false;
    };

    const glideTo = (rawTargetY: number) => {
      const maxY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = Math.min(maxY, Math.max(0, Math.round(rawTargetY)));
      const startY = window.scrollY;
      const distance = Math.abs(targetY - startY);

      if (distance < 4) {
        resetGestureTracking(window.scrollY);
        return;
      }

      cancelGlide();
      clearSettleTimer();

      if (prefersReducedMotion.matches) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        ignoreTrailingScrollUntil = performance.now() + 80;
        resetGestureTracking(targetY);
        return;
      }

      isGliding = true;
      lastGlideY = startY;
      const duration = Math.min(840, Math.max(480, 420 + distance * 0.45));
      const startTime = performance.now();

      const step = (now: number) => {
        if (!isGliding) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeInOutCubic(progress);
        const nextY = startY + (targetY - startY) * eased;

        lastGlideY = nextY;
        window.scrollTo({ top: nextY, behavior: "instant" });

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          rafId = null;
          isGliding = false;
          ignoreTrailingScrollUntil = performance.now() + 80;
          resetGestureTracking(window.scrollY);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const evaluateAndSnap = () => {
      if (isPointerOrTouchDown || isGliding || prefersReducedMotion.matches) {
        return;
      }

      // Skip while a modal/dialog is open or user is focused in a form field
      if (document.querySelector('[role="dialog"]')) {
        resetGestureTracking();
        return;
      }
      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        activeTag === "SELECT"
      ) {
        resetGestureTracking();
        return;
      }

      const metrics = getSectionMetrics();
      if (metrics.length < 2) {
        resetGestureTracking();
        return;
      }

      const currentY = window.scrollY;
      const vh = window.innerHeight;
      const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
      const lastSnapTop = metrics[metrics.length - 1].snapTop;

      // Free scrolling once inside the final contact section & footer
      if (currentY >= lastSnapTop - 12 || currentY >= maxY - 24) {
        resetGestureTracking(currentY);
        return;
      }

      if (currentY <= 8) {
        resetGestureTracking(currentY);
        return;
      }

      // Already neatly aligned to a section
      if (metrics.some((m) => Math.abs(m.snapTop - currentY) <= 8)) {
        resetGestureTracking(currentY);
        return;
      }

      let currIdx = 0;
      for (let i = 0; i < metrics.length - 1; i++) {
        if (currentY >= metrics[i].snapTop && currentY < metrics[i + 1].snapTop) {
          currIdx = i;
          break;
        }
      }

      const curr = metrics[currIdx];
      const next = metrics[currIdx + 1];
      const viewportBodyH = vh - NAVBAR_HEIGHT;
      const currVisibleFrameH = currIdx === 0 ? vh : viewportBodyH;
      const nextViewportTop = next.snapTop + NAVBAR_HEIGHT - currentY;
      const nextVisiblePx = vh - nextViewportTop;

      // If no seam with the next section is visible (e.g., reading inside a taller/expanded section), never yank back
      if (nextVisiblePx <= 0) {
        resetGestureTracking(currentY);
        return;
      }

      const netDelta = currentY - gestureOriginY;
      const effectiveDir =
        Math.abs(netDelta) > 8 ? (netDelta > 0 ? 1 : -1) : lastStepDir;
      resetGestureTracking(currentY);

      const isCurrTall = curr.height > currVisibleFrameH + TALL_SECTION_GUARD_PX;
      const minSeamPx = Math.min(MIN_SEAM_TRIGGER_PX, viewportBodyH * 0.12);

      if (effectiveDir > 0) {
        // Intentional downward scroll: only glide forward cleanly, never pull back
        if (nextVisiblePx >= minSeamPx) {
          glideTo(next.snapTop);
        }
        return;
      }

      if (effectiveDir < 0) {
        // Intentional upward scroll: only glide upward cleanly, never pull forward
        const prevVisiblePx = nextViewportTop - NAVBAR_HEIGHT;
        if (prevVisiblePx >= minSeamPx) {
          const targetUp = isCurrTall
            ? Math.max(curr.snapTop, next.snapTop - viewportBodyH)
            : curr.snapTop;
          glideTo(targetUp);
        }
        return;
      }

      // Tiny non-directional adjustment (e.g. slight drag release near alignment)
      const distToCurr = Math.abs(currentY - curr.snapTop);
      const distToNext = Math.abs(next.snapTop - currentY);
      if (Math.min(distToCurr, distToNext) <= 48) {
        glideTo(distToNext <= distToCurr ? next.snapTop : curr.snapTop);
      }
    };

    const scheduleSettle = () => {
      clearSettleTimer();
      settleTimer = window.setTimeout(evaluateAndSnap, IDLE_SETTLE_MS);
    };

    const onScroll = () => {
      const nowY = window.scrollY;

      if (isGliding) {
        // External scroll (e.g. dragging scrollbar) interrupts our glide
        if (Math.abs(nowY - lastGlideY) > 6) {
          cancelGlide();
        } else {
          return;
        }
      }

      if (
        performance.now() < ignoreTrailingScrollUntil &&
        Math.abs(nowY - prevSampleY) <= 4
      ) {
        prevSampleY = nowY;
        return;
      }

      const stepDelta = nowY - prevSampleY;
      prevSampleY = nowY;

      if (Math.abs(stepDelta) > 0.5) {
        lastStepDir = stepDelta > 0 ? 1 : -1;
      }

      if (!hasActiveGesture) {
        hasActiveGesture = true;
        gestureOriginY = nowY - stepDelta;
      }

      scheduleSettle();
    };

    const onUserInterrupt = () => {
      if (isGliding) {
        cancelGlide();
        resetGestureTracking(window.scrollY);
      }
    };

    const onTouchStart = () => {
      isPointerOrTouchDown = true;
      clearSettleTimer();
      onUserInterrupt();
    };

    const onTouchEnd = () => {
      isPointerOrTouchDown = false;
      scheduleSettle();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === " " ||
        e.key === "Home" ||
        e.key === "End"
      ) {
        onUserInterrupt();
      }
    };

    // Unify same-page hash anchor clicks (DESPLAZAR ↓, Navbar links, Hero CTA) with the same gentle glide
    const onAnchorClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      if (rawHref === "#" || rawHref === "#top") {
        e.preventDefault();
        window.history.pushState(null, "", window.location.pathname);
        glideTo(0);
        return;
      }

      let parsed: URL;
      try {
        parsed = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        parsed.origin !== window.location.origin ||
        parsed.pathname !== window.location.pathname ||
        !parsed.hash
      ) {
        return;
      }

      const id = decodeURIComponent(parsed.hash.slice(1));
      const destination = document.getElementById(id);
      if (!destination) return;

      e.preventDefault();
      window.history.pushState(null, "", parsed.hash);
      const targetTop = Math.max(
        0,
        Math.round(
          destination.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT
        )
      );
      glideTo(targetTop);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onUserInterrupt, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelGlide();
      clearSettleTimer();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return null;
}
