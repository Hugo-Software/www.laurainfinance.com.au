'use client';

import { useState, useRef, useEffect } from 'react';

interface SliderFieldProps {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
  group?: string;
}

export function SliderField({
  id,
  label,
  min,
  max,
  step,
  value,
  onChange,
  format,
  group,
}: SliderFieldProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function startEditing() {
    setEditValue(String(value));
    setEditing(true);
  }

  function commitEdit() {
    const parsed = parseFloat(editValue.replace(/[^0-9.\-]/g, ''));
    if (!isNaN(parsed)) {
      const clamped = Math.min(max, Math.max(min, parsed));
      // Round to step
      const rounded = Math.round(clamped / step) * step;
      onChange(rounded);
    }
    setEditing(false);
  }

  return (
    <div>
      {group && (
        <div className="mb-4 mt-1 border-t border-line pt-5 text-xs font-bold uppercase tracking-[0.14em] text-brass-text">
          {group}
        </div>
      )}
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        {editing ? (
          <input
            ref={inputRef}
            type="text"
            inputMode="decimal"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitEdit();
              if (e.key === 'Escape') setEditing(false);
            }}
            className="w-[140px] rounded-lg border border-line-strong bg-card px-3 py-1 text-right font-serif text-2xl"
            aria-label={`${label} value`}
          />
        ) : (
          <button
            type="button"
            onClick={startEditing}
            className="cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 font-serif text-2xl hover:text-brass-text"
            aria-label={`Edit ${label}: ${format(value)}`}
          >
            {format(value)}
          </button>
        )}
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1"
      />
    </div>
  );
}
