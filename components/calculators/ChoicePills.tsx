'use client';

interface ChoicePillsProps {
  label: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function ChoicePills({ label, options, value, onChange }: ChoicePillsProps) {
  return (
    <div>
      <div className="mb-2.5 font-semibold">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`min-h-[44px] cursor-pointer rounded-full px-[18px] py-2.5 text-sm font-semibold ${
              value === o.id
                ? 'border border-ink bg-ink text-on-dark'
                : 'border border-line-strong bg-card text-ink'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
