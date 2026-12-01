"use client";

import { animate } from "framer-motion";
import { useEffect, useRef } from "react";

type LaneSettings = {
  speed: number;
  stagger: number;
  continuous: boolean;
};

export function useCarouselLane({ speed, stagger, continuous }: LaneSettings) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLUListElement>(null);
  const controls = useRef<{ step: (direction: number) => void } | null>(null);

  useEffect(() => {
    const viewportElement = viewportRef.current;
    const trackElement = trackRef.current;
    const sequenceElement = sequenceRef.current;
    if (!viewportElement || !trackElement || !sequenceElement) return;

    const viewport = viewportElement;
    const track = trackElement;
    const sequence = sequenceElement;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let stride = 0;
    let position = 0;
    let expectedScroll = 0;
    let ready = false;
    let visible = false;
    let focused = false;
    let touching = false;
    let settling = false;
    let timer = 0;
    let frame = 0;
    let previousTime = 0;
    let lastVerticalWheel = -Infinity;
    let wheelGesture: { time: number; x: number; y: number; axis?: "horizontal" | "vertical" } | undefined;
    let releaseVelocity = 0;
    let autoplay: Animation | undefined;
    let touchOrigin: { x: number; y: number } | undefined;
    let verticalTouch = false;
    let tween: ReturnType<typeof animate> | undefined;
    let drag: { id: number; x: number; time: number; velocity: number } | undefined;

    const maxScroll = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const wrap = (value: number) => ((value % width) + width) % width;
    const loopAvailable = () => !reduced.matches && width > 0 && maxScroll() >= width * 2;

    function write(value: number) {
      viewport.scrollLeft = value;
      expectedScroll = viewport.scrollLeft;
      track.style.transform = "";
    }

    function normalize(value: number) {
      return loopAvailable()
        ? width + wrap(value)
        : Math.min(Math.max(0, value), maxScroll());
    }

    function stopAutomaticMotion() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      releaseVelocity = 0;
      if (autoplay) {
        const progress = autoplay.effect?.getComputedTiming().progress ?? 0;
        position = width + progress * width;
        autoplay.cancel();
        autoplay = undefined;
        write(position);
      } else if (frame) {
        write(position);
      }
      frame = 0;
    }

    function canMove() {
      return ready && visible && !document.hidden && !reduced.matches && !focused
        && !settling && !drag && !tween && maxScroll() > 0;
    }

    function startAutomaticMotion() {
      if (autoplay || frame || !canMove()) return;

      if (continuous && Math.abs(releaseVelocity) < 1 && loopAvailable()) {
        // A transform-only animation keeps autoplay off the main thread during page scrolling.
        const duration = width / speed * 1000;
        autoplay = track.animate([
          { transform: `translate3d(${expectedScroll - width}px, 0, 0)` },
          { transform: `translate3d(${expectedScroll - width * 2}px, 0, 0)` },
        ], { duration, iterations: Infinity });
        autoplay.currentTime = wrap(position) / speed * 1000;
        releaseVelocity = 0;
        previousTime = 0;
        return;
      }

      frame = requestAnimationFrame(tick);
    }

    function tick(time: number) {
      frame = 0;
      const elapsed = previousTime ? Math.min(time - previousTime, 48) / 1000 : 0;
      previousTime = time;
      const decay = Math.exp(-5 * elapsed);
      // Ease the drag's release velocity back to the normal autoplay speed.
      const next = position + speed * elapsed + releaseVelocity * (1 - decay) / 5;
      releaseVelocity *= decay;
      position = normalize(next);

      // Commit only after a small interval. A transform keeps the slow movement
      // smooth on browsers that round native scroll positions to whole pixels.
      if (Math.abs(position - expectedScroll) > 48 || Math.abs(position - next) > 1) {
        write(position);
      }
      track.style.transform = `translateX(${expectedScroll - position}px)`;
      startAutomaticMotion();
    }

    function stopTween() {
      tween?.stop();
      tween = undefined;
    }

    function finishInput() {
      if (touching || drag || tween) return;
      settling = false;
      position = normalize(viewport.scrollLeft);
      write(position);
      startAutomaticMotion();
    }

    function settle() {
      settling = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(finishInput, continuous ? 120 : 750);
    }

    function finishManualMotion() {
      if (continuous) {
        window.clearTimeout(timer);
        finishInput();
      } else {
        settle();
      }
    }

    function moveTo(destination: number, inertia = false) {
      const start = viewport.scrollLeft;
      const target = Math.min(Math.max(0, destination), maxScroll());
      if (reduced.matches || Math.abs(target - start) < 1) {
        write(target);
        finishManualMotion();
        return;
      }

      tween = animate(start, target, {
        duration: inertia ? 0.65 : 0.38,
        ease: inertia ? [0.12, 0.68, 0.32, 1] : "easeOut",
        onUpdate: write,
        onComplete: () => {
          tween = undefined;
          finishManualMotion();
        },
      });
    }

    function prepareInput() {
      stopAutomaticMotion();
      stopTween();
      position = viewport.scrollLeft;
    }

    function step(direction: number) {
      prepareInput();
      position = normalize(viewport.scrollLeft);
      write(position);
      moveTo(position + direction * stride);
    }

    function measure() {
      prepareInput();
      const previousWidth = width;
      const cards = sequence.children;
      const newWidth = sequence.getBoundingClientRect().width;
      if (!newWidth || cards.length < 2) return;

      const offsetInSet = previousWidth ? wrap(position) : 0;
      const offset = previousWidth - offsetInSet < 0.5 ? 0 : offsetInSet;
      width = newWidth;
      stride = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
      const next = ready && previousWidth ? offset / previousWidth * width : stride * stagger;
      position = normalize(next);
      write(position);
      ready = true;
      startAutomaticMotion();
    }

    function onScroll(event: Event) {
      if (viewport.scrollLeft === expectedScroll) return;
      // Intentional horizontal input releases autoplay before native scrolling starts.
      if (autoplay || (frame && (verticalTouch || event.timeStamp - lastVerticalWheel < 120))) {
        viewport.scrollLeft = expectedScroll;
        return;
      }
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      releaseVelocity = 0;
      if (continuous) stopTween();
      position = viewport.scrollLeft;
      expectedScroll = position;
      track.style.transform = "";
      settle();
    }

    function isHorizontalWheelGesture(event: WheelEvent) {
      if (!wheelGesture || event.timeStamp - wheelGesture.time > 160) {
        wheelGesture = { time: event.timeStamp, x: 0, y: 0 };
      }
      wheelGesture.time = event.timeStamp;
      if (event.shiftKey) wheelGesture.axis = "horizontal";

      // Hold the direction through diagonal momentum events from desktop trackpads.
      if (!wheelGesture.axis) {
        wheelGesture.x += event.deltaX;
        wheelGesture.y += Math.abs(event.deltaY);
        const horizontal = Math.abs(wheelGesture.x);
        const threshold = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? 8 : 1;
        if (horizontal >= threshold && horizontal > wheelGesture.y * 1.25) wheelGesture.axis = "horizontal";
        else if (wheelGesture.y >= threshold && wheelGesture.y >= horizontal) wheelGesture.axis = "vertical";
      }

      return wheelGesture.axis === "horizontal";
    }

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || (!event.deltaX && !event.deltaY)) return;
      const horizontal = continuous
        ? isHorizontalWheelGesture(event)
        : event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (!horizontal) {
        lastVerticalWheel = event.timeStamp;
        return;
      }
      lastVerticalWheel = -Infinity;
      prepareInput();
      settle();
    }

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType !== "mouse" || event.button !== 0 || !event.isPrimary) return;
      focused = false;
      prepareInput();
      drag = { id: event.pointerId, x: event.clientX, time: event.timeStamp, velocity: 0 };
      viewport.setPointerCapture(event.pointerId);
      viewport.dataset.dragging = "true";
    }

    function onPointerMove(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;

      const distance = drag.x - event.clientX;
      const elapsed = Math.max(event.timeStamp - drag.time, 1);
      const speed = Math.min(2.4, Math.max(-2.4, distance / elapsed));
      drag.velocity = 0.35 * drag.velocity + 0.65 * speed;
      drag.x = event.clientX;
      drag.time = event.timeStamp;
      position = normalize(position + distance);
      write(position);
    }

    function onPointerEnd(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return;
      const velocity = drag.velocity;
      const distance = 260 * velocity;
      const releasedWhileMoving = event.type === "pointerup" && event.timeStamp - drag.time < 100 && Math.abs(distance) > 12;
      drag = undefined;
      delete viewport.dataset.dragging;
      if (continuous) {
        if (releasedWhileMoving && loopAvailable()) releaseVelocity = velocity * 1000 - speed;
        finishManualMotion();
      } else if (releasedWhileMoving && !reduced.matches) {
        moveTo(viewport.scrollLeft + distance, true);
      } else {
        settle();
      }
    }

    function onTouchStart(event: TouchEvent) {
      touching = true;
      lastVerticalWheel = -Infinity;
      verticalTouch = false;
      const touch = event.touches[0];
      touchOrigin = continuous && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : undefined;
    }

    function onTouchMove(event: TouchEvent) {
      if (!touchOrigin || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const horizontal = Math.abs(touch.clientX - touchOrigin.x);
      const vertical = Math.abs(touch.clientY - touchOrigin.y);
      if (Math.max(horizontal, vertical) < 8) return;

      touchOrigin = undefined;
      verticalTouch = vertical >= horizontal;
      if (verticalTouch) return;
      prepareInput();
      settle();
    }

    function onTouchEnd(event: TouchEvent) {
      touching = event.touches.length > 0;
      if (touching) return;
      touchOrigin = undefined;
      verticalTouch = false;
      if (settling) settle();
    }

    function onFocus() {
      if (!viewport.matches(":focus-visible")) return;
      focused = true;
      stopAutomaticMotion();
    }

    function onBlur() {
      focused = false;
      startAutomaticMotion();
    }

    function onKeyDown(event: KeyboardEvent) {
      const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
      if (!(event.key in keys)) return;
      event.preventDefault();
      step(keys[event.key]);
    }

    function onVisibilityChange() {
      if (document.hidden) stopAutomaticMotion();
      else startAutomaticMotion();
    }

    controls.current = { step };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(viewport);
    resize.observe(sequence);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startAutomaticMotion();
      else stopAutomaticMotion();
    }, { rootMargin: continuous ? "120px 0px" : "0px" });
    intersection.observe(viewport);

    const listeners = new AbortController();
    const listenerOptions = { signal: listeners.signal };
    const passive = { ...listenerOptions, passive: true };
    viewport.addEventListener("scroll", onScroll, passive);
    viewport.addEventListener("wheel", onWheel, passive);
    viewport.addEventListener("pointerdown", onPointerDown, listenerOptions);
    viewport.addEventListener("pointermove", onPointerMove, listenerOptions);
    viewport.addEventListener("pointerup", onPointerEnd, listenerOptions);
    viewport.addEventListener("pointercancel", onPointerEnd, listenerOptions);
    viewport.addEventListener("lostpointercapture", onPointerEnd, listenerOptions);
    viewport.addEventListener("touchstart", onTouchStart, passive);
    if (continuous) viewport.addEventListener("touchmove", onTouchMove, passive);
    viewport.addEventListener("touchend", onTouchEnd, passive);
    viewport.addEventListener("touchcancel", onTouchEnd, passive);
    viewport.addEventListener("focus", onFocus, listenerOptions);
    viewport.addEventListener("blur", onBlur, listenerOptions);
    viewport.addEventListener("keydown", onKeyDown, listenerOptions);
    document.addEventListener("visibilitychange", onVisibilityChange, listenerOptions);
    reduced.addEventListener("change", measure, listenerOptions);

    return () => {
      listeners.abort();
      resize.disconnect();
      intersection.disconnect();
      stopAutomaticMotion();
      stopTween();
      window.clearTimeout(timer);
      controls.current = null;
    };
  }, [speed, stagger, continuous]);

  return { viewportRef, trackRef, sequenceRef, controls };
}
