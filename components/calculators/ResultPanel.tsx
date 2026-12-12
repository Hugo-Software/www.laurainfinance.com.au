'use client';

export interface BarData {
  pct: number;
  labelA: string;
  labelB: string;
}

export interface StatItem {
  label: string;
  value: string;
}

interface ResultPanelProps {
  headlineLabel: string;
  headlineValue: string;
  bar?: BarData | null;
  stats: StatItem[];
  note: string;
}

export function ResultPanel({ headlineLabel, headlineValue, bar, stats, note }: ResultPanelProps) {
  return (
    <div
      aria-live="polite"
      className="flex min-w-0 flex-[1_1_360px] flex-col gap-6 bg-ink p-10 text-on-dark"
    >
      <div>
        <div className="text-[15px] text-on-dark-muted">{headlineLabel}</div>
        <div className="break-words font-serif text-[60px] leading-[1.05] text-brass-light">
          {headlineValue}
        </div>
      </div>

      {bar && (
        <div className="flex flex-col gap-2.5">
          <div className="flex h-3 overflow-hidden rounded-full bg-dark-track">
            <div
              className="bg-brass-light transition-[width] duration-300"
              style={{ width: `${Math.min(100, Math.max(0, bar.pct))}%` }}
            />
          </div>
          <div className="flex flex-wrap justify-between gap-x-3 gap-y-1.5 text-[13px] text-on-dark-muted">
            <span>{bar.labelA}</span>
            <span>{bar.labelB}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-x-4 gap-y-[18px]">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-sm text-on-dark-muted">{s.label}</div>
            <div className="mt-1 text-xl font-semibold">{s.value}</div>
          </div>
        ))}
      </div>

      <p className="m-0 border-t border-dark-line pt-[18px] text-sm text-on-dark-muted">{note}</p>

      <a
        href="#contact"
        className="mt-auto min-h-[44px] rounded-full bg-brass px-[22px] py-[15px] text-center font-bold text-ink no-underline"
      >
        Get an accurate figure from Laura
      </a>
    </div>
  );
}
