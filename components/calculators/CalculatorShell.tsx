'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  TAB_LABELS,
  DEFAULT_STATE,
  computeCalculator,
  type TabId,
  type CalcState,
} from './calculators.config';
import { SliderField } from './SliderField';
import { ChoicePills } from './ChoicePills';
import { ResultPanel } from './ResultPanel';

// Keys that should be synced to URL
const URL_KEYS = [
  'amount', 'rate', 'years', 'freq', 'income', 'income2', 'expenses', 'debts',
  'extra', 'afford', 'offset', 'fixedPct', 'fixedRate', 'varRate',
  'rateA', 'feeA', 'mfeeA', 'rateB', 'feeB', 'mfeeB',
  'bIncome', 'bHousing', 'bGroceries', 'bTransport', 'bUtilities', 'bInsurance', 'bLifestyle', 'bOther',
  'price', 'propType', 'buyer', 'taxIncome', 'taxYear',
] as const;

function parseUrlState(params: URLSearchParams): { tab: TabId; state: Partial<CalcState> } {
  const tab = (params.get('calc') as TabId) || 'repay';
  const state: Record<string, string | number> = {};

  for (const key of URL_KEYS) {
    const val = params.get(key);
    if (val !== null) {
      const num = Number(val);
      state[key] = isNaN(num) ? val : num;
    }
  }

  return { tab: TAB_LABELS.some((t) => t.id === tab) ? tab : 'repay', state: state as Partial<CalcState> };
}

export function CalculatorShell() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlInit = parseUrlState(searchParams);

  const [activeTab, setActiveTab] = useState<TabId>(urlInit.tab);
  const [state, setState] = useState<CalcState>({ ...DEFAULT_STATE, ...urlInit.state });
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const tabListRef = useRef<HTMLDivElement>(null);

  // Update URL when state changes (debounced)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams();
      params.set('calc', activeTab);

      // Only include non-default values to keep URL short
      const result = computeCalculator(activeTab, state);
      for (const inp of result.inputs) {
        const key = inp.key as keyof CalcState;
        if (state[key] !== DEFAULT_STATE[key]) {
          params.set(key, String(state[key]));
        }
      }
      for (const ch of result.choices) {
        const key = ch.key as keyof CalcState;
        if (state[key] !== DEFAULT_STATE[key]) {
          params.set(key, String(state[key]));
        }
      }

      router.replace(`?${params.toString()}`, { scroll: false });
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [activeTab, state, router]);

  const updateField = useCallback((key: string, value: number | string) => {
    setState((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Arrow key navigation for tabs
  function handleTabKeyDown(e: React.KeyboardEvent, idx: number) {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % TAB_LABELS.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + TAB_LABELS.length) % TAB_LABELS.length;
    else return;

    e.preventDefault();
    setActiveTab(TAB_LABELS[next].id);
    const tabs = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[next]?.focus();
  }

  const result = computeCalculator(activeTab, state);

  return (
    <div>
      {/* Tab list */}
      <div
        ref={tabListRef}
        role="tablist"
        aria-label="Calculators"
        className="mt-10 flex flex-wrap gap-2"
      >
        {TAB_LABELS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            aria-controls={`panel-${t.id}`}
            id={`tab-${t.id}`}
            tabIndex={activeTab === t.id ? 0 : -1}
            onClick={() => setActiveTab(t.id)}
            onKeyDown={(e) => handleTabKeyDown(e, i)}
            className={`min-h-[44px] cursor-pointer rounded-full px-[18px] py-2.5 text-sm font-semibold ${
              activeTab === t.id
                ? 'border border-ink bg-ink text-on-dark'
                : 'border border-line-strong bg-card text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="mt-5 flex flex-wrap overflow-hidden rounded-3xl border border-[#DDD4C5] bg-card"
      >
        {/* Inputs */}
        <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-[26px] p-10">
          <div>
            <h3 className="m-0 font-serif text-[30px] font-normal leading-[1.15]">
              {result.title}
            </h3>
            <p className="mt-2 text-[15px] text-muted">{result.desc}</p>
          </div>

          {result.choices.map((c) => (
            <ChoicePills
              key={c.key}
              label={c.label}
              options={c.options}
              value={String(state[c.key as keyof CalcState])}
              onChange={(v) => updateField(c.key, isNaN(Number(v)) ? v : Number(v))}
            />
          ))}

          {result.inputs.map((inp) => (
            <SliderField
              key={`${activeTab}-${inp.key}`}
              id={`c-${inp.key}`}
              label={inp.label}
              min={inp.min}
              max={inp.max}
              step={inp.step}
              value={state[inp.key as keyof CalcState] as number}
              onChange={(v) => updateField(inp.key, v)}
              format={inp.format}
              group={inp.group}
            />
          ))}
        </div>

        {/* Results */}
        <ResultPanel
          headlineLabel={result.headlineLabel}
          headlineValue={result.headlineValue}
          bar={result.bar}
          stats={result.stats}
          note={result.note}
        />
      </div>
    </div>
  );
}
