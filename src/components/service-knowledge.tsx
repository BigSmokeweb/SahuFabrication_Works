"use client";

import {
  useId,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function ServiceKnowledge({
  chapters,
}: {
  chapters: { title: string; content: ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const prefix = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function move(event: KeyboardEvent, index: number) {
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (index + 1) % chapters.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index - 1 + chapters.length) % chapters.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = chapters.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }
  return (
    <div className="knowledge-layout">
      <div className="knowledge-index">
        <p className="eyebrow">
          Explore the details <ArrowDown size={14} aria-hidden="true" />
        </p>
        <div
          role="tablist"
          aria-label="Service guide topics"
          aria-orientation="vertical"
        >
          {chapters.map((chapter, index) => (
            <button
              key={chapter.title}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              role="tab"
              id={`${prefix}-tab-${index}`}
              aria-controls={`${prefix}-panel-${index}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => move(event, index)}
            >
              <span aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {chapter.title}
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      {chapters.map((chapter, index) => (
        <div
          key={chapter.title}
          className="knowledge-panel"
          role="tabpanel"
          id={`${prefix}-panel-${index}`}
          aria-labelledby={`${prefix}-tab-${index}`}
          hidden={active !== index}
          tabIndex={0}
        >
          <span className="knowledge-page">
            A closer look · {String(index + 1).padStart(2, "0")} /{" "}
            {String(chapters.length).padStart(2, "0")}
          </span>
          <h3>{chapter.title}</h3>
          {chapter.content}
        </div>
      ))}
    </div>
  );
}
