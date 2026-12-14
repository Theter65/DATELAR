"use client";

import { useEffect } from "react";

const NAVBAR_HEIGHT = 64;
const IDLE_SETTLE_MS = 180;
const SCROLLEND_FALLBACK_MS = 280;
const MIN_SEAM_TRIGGER_PX = 64;
const TALL_SECTION_GUARD_PX = 135;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface SectionMetric {
  snapTop: number;
  height: number;
}

export function SmoothSectionSnap() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const supportsScrollEnd = "onscrollend" in window;

    const getContainer = (): HTMLElement | null => {
      const el = document.getElementById("home-scroll");
      if (!el) return null;
      const overflowY = window.getComputedStyle(el).overflowY;
      return overflowY === "auto" || overflowY === "scroll" ? el : null;
    };

    const getScrollY = (): number => {
      const container = getContainer();
      return container ? container.scrollTop : window.scrollY;
    };

    const getViewportH = (): number => {
      const container = getContainer();
      return container ? container.clientHeight : window.innerHeight;
    };

    const getMaxY = (): number => {
      const container = getContainer();
      if (container) {
        return Math.max(0, container.scrollHeight - container.clientHeight);
      }
      return Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const scrollToY = (top: number) => {
      const container = getContainer();
      if (container) {
        container.scrollTo({ top, behavior: "instant" });
      } else {
        window.scrollTo({ top, behavior: "instant" });
      }
    };

    const getSectionMetrics = (): SectionMetric[] => {
      const container = getContainer();
      const containerTop = container
        ? container.getBoundingClientRect().top
        : 0;
      const currentY = getScrollY();

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section.snap-start")
      ).filter((section) => section.offsetParent !== null);

      return sections.map((section, idx) => {
        const rect = section.getBoundingClientRect();
        const snapTop =
          idx === 0
            ? 0
            : Math.max(
                0,
                Math.round(rect.top - containerTop + currentY - NAVBAR_HEIGHT)
              );
        return {
          snapTop,
          height: Math.round(rect.height),
        };
      });
    };

    let rafId: number | null = null;
    let settleTimer: number | null = null;
    let isPointerOrTouchDown = false;
    let isGliding = false;
    let prevSampleY = getScrollY();
    let gestureOriginY = getScrollY();
    let lastStepDir: 1 | -1 | 0 = 0;
    let hasActiveGesture = false;
    let ignoreTrailingScrollUntil = 0;

    const clearSettleTimer = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    const resetGestureTracking = (y = getScrollY()) => {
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
      if (isGliding) {
        isGliding = false;
        ignoreTrailingScrollUntil = performance.now() + 90;
      }
    };

    const glideTo = (rawTargetY: number) => {
      const targetY = Math.min(getMaxY(), Math.max(0, Math.round(rawTargetY)));
      const startY = getScrollY();
      const distance = Math.abs(targetY - startY);

      if (distance < 4) {
        resetGestureTracking(getScrollY());
        return;
      }

      cancelGlide();
      clearSettleTimer();

      if (prefersReducedMotion.matches) {
        scrollToY(targetY);
        ignoreTrailingScrollUntil = performance.now() + 90;
        resetGestureTracking(targetY);
        return;
      }

      isGliding = true;
      const duration = Math.min(540, Math.max(350, 290 + distance * 0.3));
      const startTime = performance.now();

      const step = (now: number) => {
        if (!isGliding) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutCubic(progress);
        const nextY = startY + (targetY - startY) * eased;

        scrollToY(nextY);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          rafId = null;
          isGliding = false;
          ignoreTrailingScrollUntil = performance.now() + 100;
          resetGestureTracking(getScrollY());
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const evaluateAndSnap = () => {
      clearSettleTimer();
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

      const currentY = getScrollY();
      const vh = getViewportH();
      const maxY = getMaxY();
      const lastSnapTop = metrics[metrics.length - 1].snapTop;

      // Free scrolling once inside the final contact section & footer
      if (currentY >= lastSnapTop - 12 || currentY >= maxY - 24) {
        resetGestureTracking(currentY);
        return;
      }

      if (currentY <= 10) {
        resetGestureTracking(currentY);
        return;
      }

      // Already neatly aligned to a section
      if (metrics.some((m) => Math.abs(m.snapTop - currentY) <= 10)) {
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

      // Never pull back while reading inside a taller or expanded section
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
        // Downward scroll: glide strictly forward once seam passes threshold, never pull back
        if (nextVisiblePx >= minSeamPx && next.snapTop > currentY + 4) {
          glideTo(next.snapTop);
        }
        return;
      }

      if (effectiveDir < 0) {
        // Upward scroll: glide strictly upward, never reverse downward
        const prevVisiblePx = nextViewportTop - NAVBAR_HEIGHT;
        if (prevVisiblePx >= minSeamPx) {
          const isDesktop = window.innerWidth >= 1024;
          const targetUp =
            isDesktop && isCurrTall
              ? Math.max(curr.snapTop, next.snapTop - viewportBodyH)
              : curr.snapTop;
          if (targetUp < currentY - 4) {
            glideTo(targetUp);
          }
        }
        return;
      }

      const distToCurr = Math.abs(currentY - curr.snapTop);
      const distToNext = Math.abs(next.snapTop - currentY);
      if (Math.min(distToCurr, distToNext) <= 48) {
        glideTo(distToNext <= distToCurr ? next.snapTop : curr.snapTop);
      }
    };

    const scheduleSettle = () => {
      clearSettleTimer();
      if (isPointerOrTouchDown || isGliding) return;
      const waitMs = supportsScrollEnd ? SCROLLEND_FALLBACK_MS : IDLE_SETTLE_MS;
      settleTimer = window.setTimeout(evaluateAndSnap, waitMs);
    };

    const onScroll = () => {
      if (isGliding) return;

      const nowY = getScrollY();
      if (performance.now() < ignoreTrailingScrollUntil) {
        prevSampleY = nowY;
        gestureOriginY = nowY;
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

    const onScrollEnd = () => {
      if (
        isGliding ||
        isPointerOrTouchDown ||
        !hasActiveGesture ||
        performance.now() < ignoreTrailingScrollUntil
      ) {
        return;
      }
      evaluateAndSnap();
    };

    const onUserInterrupt = () => {
      if (isGliding) {
        cancelGlide();
        resetGestureTracking(getScrollY());
      }
    };

    const onTouchStart = () => {
      isPointerOrTouchDown = true;
      clearSettleTimer();
      onUserInterrupt();
      // Reset origin cleanly right when finger lands so reversed swipes start with fresh coordinates
      gestureOriginY = getScrollY();
      prevSampleY = gestureOriginY;
      lastStepDir = 0;
    };

    const onTouchEnd = () => {
      isPointerOrTouchDown = false;
      if (hasActiveGesture) {
        scheduleSettle();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.clientX >= document.documentElement.clientWidth - 22) {
        onUserInterrupt();
      }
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
      const container = getContainer();
      const containerTop = container
        ? container.getBoundingClientRect().top
        : 0;
      const targetTop = Math.max(
        0,
        Math.round(
          destination.getBoundingClientRect().top -
            containerTop +
            getScrollY() -
            NAVBAR_HEIGHT
        )
      );
      glideTo(targetTop);
    };

    // Honor initial hash if mounted inside #home-scroll on mobile
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const destination = document.getElementById(id);
      const container = getContainer();
      if (destination && container) {
        const containerTop = container.getBoundingClientRect().top;
        const targetTop = Math.max(
          0,
          Math.round(
            destination.getBoundingClientRect().top -
              containerTop +
              container.scrollTop -
              NAVBAR_HEIGHT
          )
        );
        scrollToY(targetTop);
        resetGestureTracking(targetTop);
      }
    }

    const scrollContainerEl = document.getElementById("home-scroll");

    window.addEventListener("scroll", onScroll, { passive: true });
    scrollContainerEl?.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) {
      window.addEventListener("scrollend", onScrollEnd, { passive: true });
      scrollContainerEl?.addEventListener("scrollend", onScrollEnd, {
        passive: true,
      });
    }
    window.addEventListener("wheel", onUserInterrupt, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelGlide();
      clearSettleTimer();
      window.removeEventListener("scroll", onScroll);
      scrollContainerEl?.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) {
        window.removeEventListener("scrollend", onScrollEnd);
        scrollContainerEl?.removeEventListener("scrollend", onScrollEnd);
      }
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return null;
}
