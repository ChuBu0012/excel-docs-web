import { Monitor, Apple, Layers } from 'lucide-react';
import type { OsPlatform } from '../types/knowledge';

interface OsToggleProps {
  value: OsPlatform;
  onChange: (next: OsPlatform) => void;
  compact?: boolean;
}

export function OsToggle({ value, onChange, compact = false }: OsToggleProps) {
  const options: { id: OsPlatform; label: string; icon: typeof Monitor }[] = [
    { id: 'both', label: compact ? 'All' : 'All (Win + Mac)', icon: Layers },
    { id: 'win', label: compact ? 'Win' : 'Windows', icon: Monitor },
    { id: 'mac', label: 'Mac', icon: Apple },
  ];

  return (
    <div
      className="inline-flex shrink-0 items-center rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-[11px] font-semibold"
      role="group"
      aria-label="Target OS"
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            title={opt.id === 'both' ? 'แสดงทั้ง Windows และ Mac' : opt.id === 'win' ? 'แสดงเฉพาะ Windows' : 'แสดงเฉพาะ Mac'}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition ${
              active
                ? 'bg-white text-emerald-700 shadow-2xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Icon className="h-3 w-3" />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
