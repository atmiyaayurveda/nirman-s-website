"use client";

import { flameLabel, flameStage, type FlameStage } from "@/lib/progress";
import { useNirmaan } from "@/lib/nirmaanStore";

export function DiyaProgress({
  done,
  total,
  label,
  emptyLabel = "No tasks planned",
  tone = "default",
}: {
  done: number;
  total: number;
  label: string;
  emptyLabel?: string;
  tone?: "default" | "onMaroon";
}) {
  const { reduceMotion } = useNirmaan();
  const stage: FlameStage = flameStage(done, total);
  const count = total <= 0 ? emptyLabel : `${done} of ${total} done`;
  const flameHeight = stage === 1 ? 10 : stage === 2 ? 16 : 22;
  const glow = stage === 3 ? "#f0dca6" : stage === 2 ? "#e8c88a" : "#c8862a";

  return (
    <div className="flex items-center gap-3" role="img" aria-label={`${label}: ${flameLabel(stage)} flame, ${count}`}>
      <svg width="48" height="56" viewBox="0 0 48 56" aria-hidden="true">
        <ellipse cx="24" cy="46" rx="14" ry="5" fill="#6E1E2B" />
        <path d="M12 40c0-8 5-14 12-14s12 6 12 14" fill="#C8862A" />
        <path d="M16 40c0-6 3.5-10 8-10s8 4 8 10" fill="#E8C88A" />
        <ellipse
          cx="24"
          cy={34 - flameHeight / 2}
          rx={stage === 1 ? 3 : stage === 2 ? 4.5 : 6}
          ry={flameHeight / 2}
          fill={glow}
        />
        {stage === 3 && !reduceMotion && (
          <>
            <circle className="flame-sparkle" cx="14" cy="16" r="1.4" fill="#E8C88A" />
            <circle className="flame-sparkle" cx="34" cy="14" r="1.2" fill="#F0DCA6" />
            <circle className="flame-sparkle" cx="24" cy="8" r="1.3" fill="#E8C88A" />
          </>
        )}
        {stage === 3 && reduceMotion && (
          <>
            <circle cx="14" cy="16" r="1.4" fill="#E8C88A" />
            <circle cx="34" cy="14" r="1.2" fill="#F0DCA6" />
            <circle cx="24" cy="8" r="1.3" fill="#E8C88A" />
          </>
        )}
      </svg>
      <div>
        <div className={`text-sm font-semibold ${tone === "onMaroon" ? "text-[var(--gold-light)]" : "text-[var(--maroon)]"}`}>{label}</div>
        <div className={`text-sm ${tone === "onMaroon" ? "text-[var(--ivory)]" : "text-[var(--brown)]"}`}>
          {flameLabel(stage)} · {count}
        </div>
      </div>
    </div>
  );
}
