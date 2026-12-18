import { Monitor, Apple, Layers } from 'lucide-react';
import type { OsPlatform } from '../types/knowledge';

interface OsToggleProps {
  value: OsPlatform;
  onChange: (next: OsPlatform) => void;
  compact?: boolean;
}

export function OsToggle({ value, onChange, compact = false }: OsToggleProps) {
  const options: { id: OsPlatform; label: string; icon: typeof Monitor }[] = [
    { id: 'both', label: compact ? 'Win+Mac' : 'All (Win + Mac)', icon: Layers },
    { id: 'win', label: 'Windows', icon: Monitor },
    { id: 'mac', label: 'Mac', icon: Apple },
  ];

  return (
    <div
      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-medium"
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
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition ${
              active
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
