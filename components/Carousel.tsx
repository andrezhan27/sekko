"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useImperativeHandle, useRef, type ReactNode, type Ref } from "react";
import { useLanguage } from "./LanguageProvider";
import { useCarouselLane } from "./useCarouselLane";

type Lane = { label: string; speed: number; stagger?: number; items: ReactNode };
type LaneHandle = { step: (direction: number) => void };

function CarouselLane({
  id,
  lane,
  ref,
  continuous,
}: {
  id: string;
  lane: Lane;
  ref: Ref<LaneHandle>;
  continuous: boolean;
}) {
  const { viewportRef, trackRef, sequenceRef, controls } = useCarouselLane({
    speed: lane.speed, stagger: lane.stagger ?? 0, continuous,
  });

  useImperativeHandle(ref, () => ({ step: (direction) => controls.current?.step(direction) }), [controls]);

  return (
    <div
      id={id}
      className="carousel-lane"
      ref={viewportRef}
      role="region"
      aria-label={lane.label}
      tabIndex={0}
    >
      <div className="carousel-track" ref={trackRef}>
        {Array.from({ length: continuous ? 3 : 4 }, (_, group) => (
          <ul
            key={group}
            className={group ? "carousel-duplicate" : undefined}
            ref={group === 0 ? sequenceRef : undefined}
            role="list"
            aria-hidden={group ? true : undefined}
          >
            {lane.items}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Carousel({
  id,
  kind,
  lanes,
  heading,
  photo,
}: {
  id: string;
  kind: "food" | "reviews";
  lanes: Lane[];
  heading: ReactNode;
  photo?: ReactNode;
}) {
  const { t } = useLanguage();
  const handles = useRef(new Map<number, LaneHandle>());
  const ids = lanes.map((_, index) => `${id}-${index + 1}`);

  function step(direction: number) {
    handles.current.forEach((lane) => lane.step(direction));
  }

  return (
    <div className={`carousel carousel-${kind}`}>
      <div className="carousel-heading shell">
        {heading}
        <div className="carousel-controls">
          <button type="button" className="icon-button" aria-label={t.carousel.previous} aria-controls={ids.join(" ")} onClick={() => step(-1)}>
            <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" className="icon-button" aria-label={t.carousel.next} aria-controls={ids.join(" ")} onClick={() => step(1)}>
            <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="carousel-stage">
        {photo}
        <div className="carousel-rows">
          {lanes.map((lane, index) => (
            <CarouselLane
              key={ids[index]}
              id={ids[index]}
              lane={lane}
              continuous={kind === "reviews"}
              ref={(handle) => {
                if (handle) handles.current.set(index, handle);
                else handles.current.delete(index);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
