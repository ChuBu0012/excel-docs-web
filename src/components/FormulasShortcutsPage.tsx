import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  FunctionSquare,
  Keyboard,
  Search,
} from 'lucide-react';
import {
  FORMULAS_CATALOG,
  SHORTCUTS_CATALOG,
} from '../data/excelKnowledge';
import {
  SHEETS_FORMULAS_CATALOG,
  SHEETS_SHORTCUTS_CATALOG,
} from '../data/sheetsKnowledge';
import type { OsPlatform } from '../types/knowledge';

interface FormulasShortcutsPageProps {
  os: OsPlatform;
  platform?: 'excel' | 'sheets';
}

const EXCEL_FORMULA_CATEGORIES = [
  'All',
  'Math & Filter',
  'Logical',
  'Lookup',
  'Text & Date',
  'Dynamic 365',
  'Finance & Stats',
];

const SHEETS_FORMULA_CATEGORIES = [
  'All',
  'Google Exclusive',
  'Math & Filter',
  'Lookup',
  'Text & Date',
  'Dynamic 365',
];

const SHORTCUT_CATEGORIES = [
  'All',
  'Navigation & Selection',
  'Editing & Data Entry',
  'Formatting',
  'Formulas & Calculation',
  'Tables, Filter & Workbook',
];

export function FormulasShortcutsPage({ os, platform = 'excel' }: FormulasShortcutsPageProps) {
  const [filterQuery, setFilterQuery] = useState('');
  const [formulaCat, setFormulaCat] = useState('All');
  const [shortcutCat, setShortcutCat] = useState('All');
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  const isSheets = platform === 'sheets';
  const formulasSource = isSheets ? SHEETS_FORMULAS_CATALOG : FORMULAS_CATALOG;
  const shortcutsSource = isSheets ? SHEETS_SHORTCUTS_CATALOG : SHORTCUTS_CATALOG;
  const formulaCategories = isSheets ? SHEETS_FORMULA_CATEGORIES : EXCEL_FORMULA_CATEGORIES;

  const q = filterQuery.trim().toLowerCase();

  const filteredFormulas = useMemo(
    () =>
      formulasSource.filter((f) => {
        const matchesCat = formulaCat === 'All' || f.category === formulaCat;
        const matchesQ =
          !q ||
          f.name.toLowerCase().includes(q) ||
          f.syntax.toLowerCase().includes(q) ||
          f.purpose.toLowerCase().includes(q);
        return matchesCat && matchesQ;
      }),
    [formulasSource, formulaCat, q]
  );

  const filteredShortcuts = useMemo(
    () =>
      shortcutsSource.filter((s) => {
        const matchesCat = shortcutCat === 'All' || s.category === shortcutCat;
        const matchesQ =
          !q ||
          s.action.toLowerCase().includes(q) ||
          s.win.toLowerCase().includes(q) ||
          s.mac.toLowerCase().includes(q) ||
          s.tip.toLowerCase().includes(q);
        return matchesCat && matchesQ;
      }),
    [shortcutsSource, shortcutCat, q]
  );

  const handleCopy = (syntax: string) => {
    void navigator.clipboard?.writeText(syntax);
    setCopiedFormula(syntax);
    setTimeout(() => setCopiedFormula(null), 1600);
  };

  return (
    <div className="max-w-4xl space-y-8">
      {/* Page Header */}
      <div className="rounded-2xl border border-emerald-200/80 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <FunctionSquare className="h-3.5 w-3.5" />
              <span>Master Reference · Formulas & Shortcuts</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {isSheets ? 'รวมสูตรทำงานจริง & คีย์ลัด Google Sheets' : 'รวมสูตรทำงานจริง & คีย์ลัด Excel 365'}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              หน้าเดียวจบสำหรับเปิดอ้างอิงตอนทำงานจริง — ค้นหาสูตรหรือคีย์ลัดได้พร้อมกันทั้ง
              Windows และ Mac
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href="#section-formulas"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700"
            >
              <FunctionSquare className="h-3.5 w-3.5 text-emerald-600" />
              <span>สูตร ({filteredFormulas.length})</span>
            </a>
            <a
              href="#section-shortcuts"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700"
            >
              <Keyboard className="h-3.5 w-3.5 text-emerald-600" />
              <span>คีย์ลัด ({filteredShortcuts.length})</span>
            </a>
          </div>
        </div>

        {/* Unified Instant Filter */}
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="กรองสูตรหรือคีย์ลัดในหน้านี้ เช่น XLOOKUP, SUMIFS, Paste Special, Ctrl+T..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* SECTION 1: FORMULAS */}
      <section id="section-formulas" className="scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <FunctionSquare className="h-4 w-4" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              1. รวมสูตรทำงานจริง ({filteredFormulas.length} ชุด)
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {formulaCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFormulaCat(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                formulaCat === cat
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'All' ? 'ทุกหมวด' : cat}
            </button>
          ))}
        </div>

        {filteredFormulas.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            ไม่พบสูตรที่ตรงกับคำค้น "{filterQuery}"
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {filteredFormulas.map((f) => (
              <div
                key={f.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-base font-bold text-slate-900">
                      {f.name}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        f.level === 'Modern 365'
                          ? 'bg-emerald-100 text-emerald-800'
                          : f.level === 'Advanced'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {f.level}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {f.purpose}
                  </p>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-start justify-between gap-2 rounded-xl bg-emerald-50/70 px-3 py-2">
                    <code className="break-all font-mono text-xs font-semibold text-emerald-950">
                      {f.syntax}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy(f.syntax)}
                      className="shrink-0 rounded p-1 text-emerald-700 hover:bg-emerald-100"
                      title="คัดลอกสูตร"
                    >
                      {copiedFormula === f.syntax ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-xs text-slate-500">
                    Ex: <span className="text-slate-800">{f.example}</span> →{' '}
                    <strong className="text-emerald-700">{f.result}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 2: SHORTCUTS */}
      <section id="section-shortcuts" className="scroll-mt-24 space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-emerald-400">
            <Keyboard className="h-4 w-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            2. รวมคีย์ลัดสำคัญ ({filteredShortcuts.length} รายการ)
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SHORTCUT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setShortcutCat(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                shortcutCat === cat
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'All' ? 'ทุกหมวด' : cat}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500 uppercase">
                  <th className="px-4 py-3.5">Action</th>
                  {(os === 'both' || os === 'win') && (
                    <th className="px-4 py-3.5">Windows</th>
                  )}
                  {(os === 'both' || os === 'mac') && (
                    <th className="px-4 py-3.5">Mac</th>
                  )}
                  <th className="px-4 py-3.5">Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredShortcuts.map((s, idx) => (
                  <tr key={idx} className="hover:bg-emerald-50/30">
                    <td className="px-4 py-3.5 font-medium text-slate-900">
                      {s.action}
                    </td>
                    {(os === 'both' || os === 'win') && (
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <kbd className="rounded-md border border-slate-200 bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-800">
                          {s.win}
                        </kbd>
                      </td>
                    )}
                    {(os === 'both' || os === 'mac') && (
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <kbd className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 font-mono text-xs font-semibold text-emerald-900">
                          {s.mac}
                        </kbd>
                      </td>
                    )}
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600">
                      {s.tip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
