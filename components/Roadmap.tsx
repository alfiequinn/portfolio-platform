"use client";

import { useState } from "react";
import { roadmap, type PhaseStatus } from "@/content/roadmap";

// Each phase has its own themed emoji (in roadmap.ts); its status is shown by the circle's style.
const statusCircle: Record<PhaseStatus, string> = {
  complete: "border-accent bg-accent/20",
  "in-progress": "border-accent bg-accent/10",
  next: "border-dashed border-accent",
  planned: "border-border [&>span]:opacity-50",
};

const statusLabel: Record<PhaseStatus, string> = {
  complete: "Complete",
  "in-progress": "We are here",
  next: "Next up",
  planned: "Planned",
};

// A horizontal stepper of phases. Clicking a phase shows its details underneath;
// it starts on the phase that is currently in progress.
export function Roadmap() {
  const currentIndex = Math.max(
    roadmap.findIndex((phase) => phase.status === "in-progress"),
    0,
  );
  const [selected, setSelected] = useState(currentIndex);
  const phase = roadmap[selected];

  const done = phase.items.filter((item) => item.done).length;
  const percent = Math.round((done / phase.items.length) * 100);

  return (
    <div className="mt-4">
      {/* Steps: scroll sideways on narrow screens rather than squashing.
          overflow-x-auto also clips vertically, so pt-2 leaves room for the selected step's ring. */}
      <ol className="flex overflow-x-auto pt-2 pb-2">
        {roadmap.map((step, i) => {
          const isSelected = i === selected;
          return (
            <li key={step.title} className="relative min-w-28 flex-1">
              {/* Connector to the next step; green once this step is complete */}
              {i < roadmap.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 top-5 h-0.5 w-full ${
                    step.status === "complete" ? "bg-accent" : "bg-border"
                  }`}
                />
              ) : null}

              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={isSelected}
                className="group relative flex w-full flex-col items-center gap-2 px-1 text-center"
              >
                <span
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background text-base transition group-hover:border-accent ${
                    statusCircle[step.status]
                  } ${isSelected ? "ring-2 ring-accent-fg ring-offset-2 ring-offset-background" : ""}`}
                >
                  <span aria-hidden="true">{step.emoji}</span>
                  {step.status === "complete" ? (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white"
                    >
                      ✓
                    </span>
                  ) : null}
                </span>
                <span
                  className={`text-xs leading-tight transition-colors ${
                    isSelected
                      ? "font-semibold text-accent-fg"
                      : step.status === "planned"
                        ? "opacity-60 group-hover:opacity-100"
                        : "group-hover:text-accent-fg"
                  }`}
                >
                  <span className="block opacity-80">Phase {i + 1}</span>
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Details for the selected phase */}
      <div className="mt-4 rounded-lg border-2 border-accent bg-accent/10 p-4" aria-live="polite">
        <p className="text-sm font-semibold text-accent-fg">{statusLabel[phase.status]}</p>
        <p className="mt-1 text-lg font-semibold">
          <span aria-hidden="true">{phase.emoji}</span> Phase {selected + 1} – {phase.title}
        </p>
        <p className="mt-1 text-sm opacity-80">{phase.goal}</p>

        <div className="mt-3 flex items-center gap-3 text-sm">
          <div className="h-2 flex-1 rounded-full bg-border" aria-hidden="true">
            <div className="h-2 rounded-full bg-accent" style={{ width: `${percent}%` }} />
          </div>
          <span>
            {done} of {phase.items.length} done
          </span>
        </div>

        <ul className="mt-3 space-y-1 text-sm">
          {phase.items.map((item) => (
            <li key={item.label} className={item.done ? undefined : "opacity-70"}>
              <span aria-hidden="true" className="mr-2">
                {item.done ? "✅" : "⬜"}
              </span>
              <span className="sr-only">{item.done ? "Done: " : "To do: "}</span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
