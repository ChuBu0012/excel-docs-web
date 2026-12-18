import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Keyboard,
  Layers,
  Lock,
  Paintbrush,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { InteractiveWidgetId } from '../types/knowledge';

const COLS = ['A', 'B', 'C', 'D', 'E'];

function FreezePanesLab() {
  const [selected, setSelected] = useState<{ r: number; c: number }>({ r: 2, c: 1 }); // B3 default

  const cellName = `${COLS[selected.c]}${selected.r + 1}`;
  const frozenRowsText =
    selected.r === 0 ? 'ไม่ล็อกแถว' : `ล็อกแถว 1–${selected.r}`;
  const frozenColsText =
    selected.c === 0
      ? 'ไม่ล็อกคอลัมน์'
      : `ล็อกคอลัมน์ A${selected.c > 1 ? `–${COLS[selected.c - 1]}` : ''}`;

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <Lock className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: คลิกเลือกเซลล์เพื่อจำลอง Freeze Panes</span>
        </div>
        <span className="rounded-md bg-white px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 border border-emerald-200">
          คลิก {cellName} → {frozenRowsText} & {frozenColsText}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center font-mono text-xs bg-white rounded-lg overflow-hidden border border-slate-200">
          <thead>
            <tr className="bg-slate-100 text-slate-500">
              <th className="w-9 border-b border-r border-slate-200 py-1.5"></th>
              {COLS.map((col, cIdx) => (
                <th
                  key={col}
                  className={`border-b border-r border-slate-200 py-1.5 last:border-r-0 ${
                    cIdx < selected.c ? 'bg-emerald-100 text-emerald-800 font-bold' : ''
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3, 4].map((rIdx) => (
              <tr key={rIdx}>
                <td
                  className={`border-b border-r border-slate-200 py-2 font-semibold ${
                    rIdx < selected.r
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {rIdx + 1}
                </td>
                {COLS.map((col, cIdx) => {
                  const isActive = rIdx === selected.r && cIdx === selected.c;
                  const isFrozenRow = rIdx < selected.r;
                  const isFrozenCol = cIdx < selected.c;
                  const isFrozen = isFrozenRow || isFrozenCol;
                  return (
                    <td key={col} className="border-b border-r border-slate-200 p-0 last:border-r-0">
                      <button
                        type="button"
                        onClick={() => setSelected({ r: rIdx, c: cIdx })}
                        className={`w-full py-2 text-xs transition ${
                          isActive
                            ? 'bg-emerald-600 font-bold text-white ring-2 ring-inset ring-emerald-800'
                            : isFrozen
                            ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {isActive ? `${col}${rIdx + 1} (เลือก)` : isFrozen ? '🔒' : `${col}${rIdx + 1}`}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CellRefLab() {
  const modes = [
    { label: 'B2 (Relative)', ref: 'B2', down: 'B3', right: 'C2', desc: 'ไม่ล็อก — เลื่อนตามทั้งแถวและคอลัมน์' },
    { label: '$B$2 (Absolute)', ref: '$B$2', down: '$B$2', right: '$B$2', desc: 'ล็อกตายตัว — ไม่เปลี่ยนไม่ว่าจะลากไปทางไหน' },
    { label: 'B$2 (Mixed Row)', ref: 'B$2', down: 'B$2', right: 'C$2', desc: 'ล็อกเฉพาะแถว 2 — ลากขวาคอลัมน์เปลี่ยนได้' },
    { label: '$B2 (Mixed Col)', ref: '$B2', down: '$B3', right: '$B2', desc: 'ล็อกเฉพาะคอลัมน์ B — ลากลงแถวเปลี่ยนได้' },
  ];
  const [idx, setIdx] = useState(1);
  const current = modes[idx];

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-emerald-900">
          Interactive: จำลองการกด F4 (Win) / Cmd+T (Mac)
        </span>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % modes.length)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>กด F4 / Cmd+T ({current.ref})</span>
        </button>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="text-[11px] text-slate-400">สูตรต้นฉบับ</div>
          <div className="mt-1 font-mono text-sm font-bold text-slate-900">={current.ref}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="text-[11px] text-slate-400">เมื่อลากลง 1 แถว</div>
          <div className="mt-1 font-mono text-sm font-bold text-emerald-700">={current.down}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="text-[11px] text-slate-400">เมื่อลากขวา 1 คอลัมน์</div>
          <div className="mt-1 font-mono text-sm font-bold text-emerald-700">={current.right}</div>
        </div>
      </div>
      <p className="text-xs text-slate-600">{current.desc}</p>
    </div>
  );
}

const EMP_DATA = [
  { id: 'E001', name: 'Somchai', dept: 'Sales', salary: '38,000' },
  { id: 'E002', name: 'Suda', dept: 'Finance', salary: '45,000' },
  { id: 'E003', name: 'Niran', dept: 'IT', salary: '52,000' },
];

function XlookupSandbox() {
  const [lookupId, setLookupId] = useState('E002');
  const match = EMP_DATA.find((e) => e.id === lookupId);

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <Search className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: ทดลอง XLOOKUP (ค้นหาไปฝั่งซ้าย)</span>
        </div>
        <div className="flex gap-1.5">
          {['E001', 'E002', 'E003', 'E999'].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setLookupId(id)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition ${
                lookupId === id
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {id}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-emerald-200 bg-white px-3.5 py-2.5 font-mono text-xs">
        <span className="text-slate-500">=XLOOKUP(</span>
        <span className="font-bold text-emerald-700">"{lookupId}"</span>
        <span className="text-slate-500">, $B$2:$B$4, $A$2:$A$4, "ไม่พบรหัส")</span>
        <span className="ml-2 font-bold text-slate-900">
          → {match ? `"${match.name}" (${match.dept})` : '"ไม่พบรหัส"'}
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="px-3 py-1.5">A (Name - Return)</th>
              <th className="px-3 py-1.5">B (EmpID - Lookup)</th>
              <th className="px-3 py-1.5">C (Dept)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {EMP_DATA.map((row) => {
              const hit = row.id === lookupId;
              return (
                <tr key={row.id} className={hit ? 'bg-emerald-50 font-semibold text-emerald-900' : 'text-slate-600'}>
                  <td className="px-3 py-1.5">{row.name}</td>
                  <td className="px-3 py-1.5">{row.id}</td>
                  <td className="px-3 py-1.5">{row.dept}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const SALES_ROWS = [
  { month: 'Jan', region: 'North', category: 'Laptop', sales: 45000 },
  { month: 'Jan', region: 'South', category: 'Mouse', sales: 12000 },
  { month: 'Feb', region: 'North', category: 'Monitor', sales: 28000 },
  { month: 'Feb', region: 'South', category: 'Laptop', sales: 38000 },
  { month: 'Mar', region: 'North', category: 'Laptop', sales: 60000 },
  { month: 'Mar', region: 'South', category: 'Monitor', sales: 22000 },
];

function PivotChartSim() {
  const [region, setRegion] = useState<string>('All');
  const [category, setCategory] = useState<string>('All');

  const filtered = useMemo(
    () =>
      SALES_ROWS.filter(
        (r) =>
          (region === 'All' || r.region === region) &&
          (category === 'All' || r.category === category)
      ),
    [region, category]
  );

  const byMonth = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar'];
    return months.map((m) => ({
      month: m,
      total: filtered
        .filter((r) => r.month === m)
        .reduce((acc, cur) => acc + cur.sales, 0),
    }));
  }, [filtered]);

  const maxVal = Math.max(1, ...byMonth.map((b) => b.total));
  const grandTotal = filtered.reduce((acc, cur) => acc + cur.sales, 0);

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: Slicer + PivotChart Simulator</span>
        </div>
        <span className="rounded-md bg-white px-2.5 py-1 font-mono text-xs font-bold text-emerald-700 border border-emerald-200">
          Grand Total: ฿{grandTotal.toLocaleString()}
        </span>
      </div>

      {/* Slicers */}
      <div className="flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-600">Region Slicer:</span>
          {['All', 'North', 'South'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                region === r
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-600">Category Slicer:</span>
          {['All', 'Laptop', 'Monitor', 'Mouse'].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                category === c
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Live Bar Chart + Pivot Summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <div className="mb-3 text-[11px] font-semibold text-slate-500">
            PivotChart: Monthly Sales (฿)
          </div>
          <div className="flex h-32 items-end justify-around gap-3 pt-4">
            {byMonth.map((b) => {
              const heightPct = Math.round((b.total / maxVal) * 100);
              return (
                <div key={b.month} className="flex flex-1 flex-col items-center gap-1">
                  <span className="font-mono text-[10px] font-semibold text-slate-600">
                    {b.total > 0 ? `${(b.total / 1000).toFixed(0)}k` : '0'}
                  </span>
                  <div className="flex h-20 w-full items-end justify-center">
                    <div
                      className="w-10 rounded-t-md bg-emerald-600 transition-all duration-300"
                      style={{ height: `${Math.max(4, heightPct)}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-700">{b.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <div className="mb-2 text-[11px] font-semibold text-slate-500">
            PivotTable Summary
          </div>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-1.5">Month</th>
                <th className="py-1.5 text-right">Sum of Sales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {byMonth.map((b) => (
                <tr key={b.month}>
                  <td className="py-1.5 text-slate-700">{b.month}</td>
                  <td className="py-1.5 text-right font-semibold text-slate-900">
                    ฿{b.total.toLocaleString()}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold text-emerald-800">
                <td className="py-1.5">Grand Total</td>
                <td className="py-1.5 text-right">฿{grandTotal.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const FORMAT_PRESETS = [
  {
    code: '#,##0',
    label: 'คั่นหลักพัน',
    format: (n: number) => ({
      text: Math.round(n).toLocaleString('en-US'),
      isRed: false,
    }),
  },
  {
    code: '#,##0.00;[Red](#,##0.00);"-"',
    label: 'งบการเงิน (ลบสีแดง / 0 เป็น -)',
    format: (n: number) => {
      if (n === 0) return { text: '-', isRed: false };
      const abs = Math.abs(n).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return n < 0 ? { text: `(${abs})`, isRed: true } : { text: abs, isRed: false };
    },
  },
  {
    code: '#,##0 "บาท"',
    label: 'ใส่หน่วย (ยัง SUM ได้)',
    format: (n: number) => ({
      text: `${Math.round(n).toLocaleString('en-US')} บาท`,
      isRed: false,
    }),
  },
  {
    code: '#,##0,,"M"',
    label: 'ย่อหลักล้าน (Dashboard)',
    format: (n: number) => ({
      text: `${(n / 1_000_000).toFixed(1)}M`,
      isRed: false,
    }),
  },
  {
    code: '00000',
    label: 'คงเลข 0 นำหน้า',
    format: (n: number) => ({
      text: String(Math.max(0, Math.round(n))).padStart(5, '0'),
      isRed: false,
    }),
  },
];

function CustomFormatLab() {
  const [rawValue, setRawValue] = useState<number>(-2500);
  const [presetIdx, setPresetIdx] = useState<number>(1);
  const preset = FORMAT_PRESETS[presetIdx];
  const formatted = preset.format(rawValue);

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <Paintbrush className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: ทดลอง Custom Number Format (Value vs Display)</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[15000, -2500, 0, 45, 2500000].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setRawValue(v)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition ${
                rawValue === v
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {v.toLocaleString()}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {FORMAT_PRESETS.map((p, idx) => (
          <button
            key={p.code}
            type="button"
            onClick={() => setPresetIdx(idx)}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition ${
              presetIdx === idx
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
            }`}
          >
            {p.code}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] font-semibold text-slate-400 uppercase">
            ค่าจริงใน Formula Bar (ใช้คำนวณ)
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900">
            {rawValue}
          </div>
          <div className="mt-1 text-[11px] text-emerald-700">
            นำไปใช้ใน =SUM() ได้ตามปกติ ✓
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] font-semibold text-slate-400 uppercase">
            ผลที่แสดงบนเซลล์ ({preset.label})
          </div>
          <div
            className={`mt-1 font-mono text-lg font-bold ${
              formatted.isRed ? 'text-rose-600' : 'text-emerald-800'
            }`}
          >
            {formatted.text}
          </div>
          <div className="mt-1 font-mono text-[11px] text-slate-500">
            Format: {preset.code}
          </div>
        </div>
      </div>
    </div>
  );
}

const SHORTCUT_QUIZ_ITEMS = [
  {
    task: 'เลือกเฉพาะเซลล์ที่มองเห็น (ข้ามแถวที่ถูกซ่อน/Filter)',
    options: ['Alt + ; / Cmd + Shift + Z', 'Ctrl + A / Cmd + A', 'Ctrl + Shift + L / Cmd + Shift + F'],
    answerIdx: 0,
    note: 'ป้องกันไม่ให้ Copy แถวที่ซ่อนอยู่ติดไปด้วย',
  },
  {
    task: 'วางเฉพาะค่า (Paste Special > Values)',
    options: ['Ctrl + V / Cmd + V', 'Ctrl + Alt + V / Control + Cmd + V', 'Ctrl + D / Control + D'],
    answerIdx: 1,
    note: 'เปิดหน้าต่าง Paste Special แล้วเลือก Values เพื่อตัดสูตรทิ้ง',
  },
  {
    task: 'สลับใส่เครื่องหมาย $ ล็อกเซลล์ ($A$1) ขณะพิมพ์สูตร',
    options: ['F2 / Control + U', 'F4 / Cmd + T', 'F9 / Fn + F9'],
    answerIdx: 1,
    note: 'วนลูป A1 → $A$1 → A$1 → $A1',
  },
  {
    task: 'เปิด/ปิด Total Row ท้าย Excel Table',
    options: ['Ctrl + T / Cmd + T', 'Ctrl + Shift + T / Control + Shift + T', 'Alt + = / Cmd + Shift + T'],
    answerIdx: 1,
    note: 'สร้างแถวสรุปอัตโนมัติด้วยสูตร SUBTOTAL',
  },
  {
    task: 'สร้างกราฟทันทีบนชีตปัจจุบัน (Quick Embedded Chart)',
    options: ['Alt + F1 / Fn + Option + F1', 'Ctrl + 1 / Cmd + 1', 'Ctrl + F3 / Cmd + F3'],
    answerIdx: 0,
    note: 'คลิกในตารางแล้วกดปุ่มเดียวได้กราฟทันที',
  },
];

function ShortcutQuizLab() {
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const current = SHORTCUT_QUIZ_ITEMS[qIdx];
  const isCorrect = picked === current.answerIdx;

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === current.answerIdx) setScore((s) => s + 1);
  };

  const handleNext = () => {
    setPicked(null);
    setQIdx((i) => {
      const next = (i + 1) % SHORTCUT_QUIZ_ITEMS.length;
      if (next === 0) setScore(0);
      return next;
    });
  };

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <Keyboard className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: ทดสอบความแม่นคีย์ลัด (Win / Mac)</span>
        </div>
        <span className="rounded-md border border-emerald-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700">
          ข้อที่ {qIdx + 1}/{SHORTCUT_QUIZ_ITEMS.length} · คะแนน {score}
        </span>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-3">
        <div className="text-sm font-semibold text-slate-900">{current.task}</div>
        <div className="grid gap-2 sm:grid-cols-3">
          {current.options.map((opt, idx) => {
            let style = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400';
            if (picked !== null) {
              if (idx === current.answerIdx) {
                style = 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500';
              } else if (idx === picked) {
                style = 'border-rose-400 bg-rose-50 text-rose-900';
              } else {
                style = 'border-slate-200 bg-white text-slate-400';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handlePick(idx)}
                className={`rounded-lg border px-3 py-2 text-left font-mono text-xs font-semibold transition ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs">
            <span className={`inline-flex items-center gap-1.5 font-medium ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
              {isCorrect ? 'ถูกต้อง! ' : 'ยังไม่ตรง — '}
              <span className="text-slate-600">{current.note}</span>
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
            >
              {qIdx === SHORTCUT_QUIZ_ITEMS.length - 1 ? 'เริ่มรอบใหม่' : 'ข้อถัดไป →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const CF_ROWS = [
  { id: 'ORD-01', customer: 'Alpha Co', amount: '15,000', status: 'Paid' },
  { id: 'ORD-02', customer: 'Beta Ltd', amount: '8,500', status: 'Pending' },
  { id: 'ORD-03', customer: 'Gamma Inc', amount: '42,000', status: 'Paid' },
  { id: 'ORD-04', customer: 'Delta Co', amount: '12,000', status: 'Pending' },
];

type CfFormulaMode = 'lock-col' | 'lock-both' | 'no-lock';

function ConditionalFormatLab() {
  const [mode, setMode] = useState<CfFormulaMode>('lock-col');
  const [d2Status, setD2Status] = useState<'Paid' | 'Pending'>('Paid');

  const rows = CF_ROWS.map((r, i) => (i === 0 ? { ...r, status: d2Status } : r));

  const formulaMap: Record<CfFormulaMode, { code: string; label: string; note: string }> = {
    'lock-col': {
      code: '=$D2="Paid"',
      label: 'ถูกต้อง (ล็อกเฉพาะคอลัมน์ $D)',
      note: 'ทุกคอลัมน์ในแถวเดียวกันเช็กช่อง D ของแถวตัวเอง → ไฮไลต์ทั้งแถวที่ Paid',
    },
    'lock-both': {
      code: '=$D$2="Paid"',
      label: 'ผิดยอดฮิต (ล็อกตายตัว $D$2)',
      note: 'ทุกแถวไปเช็กแค่ D2 ช่องเดียว! ถ้า D2 เป็น Paid จะเขียวทั้งตาราง ถ้าเป็น Pending จะไม่เขียวเลย',
    },
    'no-lock': {
      code: '=D2="Paid"',
      label: 'ผิด (ไม่ใส่ $ เลย)',
      note: 'เมื่อ Excel ขยับไปตรวจคอลัมน์ B/C/D สูตรจะเลื่อนเป็น E2/F2 ทำให้ไฮไลต์แค่คอลัมน์ A ช่องเดียว',
    },
  };

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: ทดสอบสูตร Conditional Formatting ไฮไลต์ทั้งแถว</span>
        </div>
        <button
          type="button"
          onClick={() => setD2Status((s) => (s === 'Paid' ? 'Pending' : 'Paid'))}
          className="rounded-md border border-emerald-200 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
        >
          สลับค่า D2: <span className="font-mono">{d2Status}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['lock-col', 'lock-both', 'no-lock'] as CfFormulaMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
              mode === m
                ? m === 'lock-col'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {formulaMap[m].code}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="px-3 py-1.5">A (OrderID)</th>
              <th className="px-3 py-1.5">B (Customer)</th>
              <th className="px-3 py-1.5">C (Amount)</th>
              <th className="px-3 py-1.5">D (Status)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r, rIdx) => {
              const rowLit =
                mode === 'lock-col'
                  ? r.status === 'Paid'
                  : mode === 'lock-both'
                  ? d2Status === 'Paid'
                  : false;
              const colALit = mode === 'no-lock' && r.status === 'Paid';
              return (
                <tr key={r.id} className={rowLit ? 'bg-emerald-100/80 text-emerald-950' : 'text-slate-700'}>
                  <td className={`px-3 py-1.5 font-semibold ${colALit ? 'bg-emerald-100/80 text-emerald-950' : ''}`}>
                    {r.id}
                  </td>
                  <td className="px-3 py-1.5">{r.customer}</td>
                  <td className="px-3 py-1.5">{r.amount}</td>
                  <td className="px-3 py-1.5 font-semibold">
                    {r.status}
                    {rIdx === 0 && <span className="ml-1 text-[10px] text-slate-400">(D2)</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-slate-700">
        <strong className={mode === 'lock-col' ? 'text-emerald-800' : 'text-rose-700'}>
          {formulaMap[mode].label}:
        </strong>{' '}
        {formulaMap[mode].note}
      </div>
    </div>
  );
}

const QUERY_SOURCE = [
  { id: 'ORD-01', region: 'North', status: 'Paid', sales: 45000 },
  { id: 'ORD-02', region: 'South', status: 'Pending', sales: 12000 },
  { id: 'ORD-03', region: 'North', status: 'Paid', sales: 60000 },
  { id: 'ORD-04', region: 'Central', status: 'Paid', sales: 32000 },
  { id: 'ORD-05', region: 'South', status: 'Paid', sales: 28000 },
];

function SheetsQueryLab() {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Paid' | 'Pending'>('Paid');
  const [groupByRegion, setGroupByRegion] = useState(true);
  const [sortDesc, setSortDesc] = useState(true);

  const queryText = useMemo(() => {
    const whereClause = statusFilter === 'All' ? '' : ` WHERE C = '${statusFilter}'`;
    if (groupByRegion) {
      const orderClause = sortDesc ? ' ORDER BY SUM(D) DESC' : '';
      return `=QUERY(A1:D6, "SELECT B, SUM(D), COUNT(A)${whereClause} GROUP BY B${orderClause}", 1)`;
    }
    const orderClause = sortDesc ? ' ORDER BY D DESC' : '';
    return `=QUERY(A1:D6, "SELECT A, B, C, D${whereClause}${orderClause}", 1)`;
  }, [statusFilter, groupByRegion, sortDesc]);

  const resultRows = useMemo(() => {
    const filtered = QUERY_SOURCE.filter(
      (r) => statusFilter === 'All' || r.status === statusFilter
    );
    if (groupByRegion) {
      const map = new Map<string, { sum: number; count: number }>();
      for (const r of filtered) {
        const cur = map.get(r.region) ?? { sum: 0, count: 0 };
        map.set(r.region, { sum: cur.sum + r.sales, count: cur.count + 1 });
      }
      const list = Array.from(map.entries()).map(([region, v]) => ({
        region,
        sum: v.sum,
        count: v.count,
      }));
      if (sortDesc) list.sort((a, b) => b.sum - a.sum);
      return list;
    }
    const raw = [...filtered];
    if (sortDesc) raw.sort((a, b) => b.sales - a.sales);
    return raw;
  }, [statusFilter, groupByRegion, sortDesc]);

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <Database className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: ทดลองสร้างสูตร =QUERY() แบบ SQL</span>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {(['All', 'Paid', 'Pending'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`rounded-md px-2.5 py-1 font-semibold transition ${
                statusFilter === s
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              {s === 'All' ? 'ทุก Status' : `WHERE C='${s}'`}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => setGroupByRegion((v) => !v)}
          className={`rounded-lg px-3 py-1.5 font-mono font-semibold transition ${
            groupByRegion
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          GROUP BY B ({groupByRegion ? 'ON' : 'OFF'})
        </button>
        <button
          type="button"
          onClick={() => setSortDesc((v) => !v)}
          className={`rounded-lg px-3 py-1.5 font-mono font-semibold transition ${
            sortDesc
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-700'
          }`}
        >
          ORDER BY DESC ({sortDesc ? 'ON' : 'OFF'})
        </button>
      </div>

      <div className="rounded-lg border border-emerald-200 bg-white px-3.5 py-2.5 font-mono text-xs text-emerald-950 break-all">
        {queryText}
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              {groupByRegion ? (
                <>
                  <th className="px-3 py-1.5">Region</th>
                  <th className="px-3 py-1.5 text-right">sum Sales</th>
                  <th className="px-3 py-1.5 text-right">count OrderID</th>
                </>
              ) : (
                <>
                  <th className="px-3 py-1.5">OrderID</th>
                  <th className="px-3 py-1.5">Region</th>
                  <th className="px-3 py-1.5">Status</th>
                  <th className="px-3 py-1.5 text-right">Sales</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {groupByRegion
              ? (resultRows as { region: string; sum: number; count: number }[]).map((r) => (
                  <tr key={r.region} className="text-slate-800">
                    <td className="px-3 py-1.5 font-semibold">{r.region}</td>
                    <td className="px-3 py-1.5 text-right font-bold text-emerald-700">
                      ฿{r.sum.toLocaleString()}
                    </td>
                    <td className="px-3 py-1.5 text-right">{r.count}</td>
                  </tr>
                ))
              : (resultRows as typeof QUERY_SOURCE).map((r) => (
                  <tr key={r.id} className="text-slate-800">
                    <td className="px-3 py-1.5 font-semibold">{r.id}</td>
                    <td className="px-3 py-1.5">{r.region}</td>
                    <td className="px-3 py-1.5">{r.status}</td>
                    <td className="px-3 py-1.5 text-right font-bold text-emerald-700">
                      ฿{r.sales.toLocaleString()}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SheetsArrayLab() {
  const [mode, setMode] = useState<'array' | 'regex' | 'split'>('array');
  const [rows, setRows] = useState([
    { raw: 'Item: TH-2026', qty: 2, price: 5000 },
    { raw: 'Item: JP-1042', qty: 3, price: 3000 },
  ]);

  const addRow = () => {
    if (rows.length >= 4) return;
    setRows((prev) => [
      ...prev,
      { raw: `Item: US-${2050 + prev.length}`, qty: prev.length + 1, price: 4200 },
    ]);
  };

  const resetRows = () => {
    setRows([
      { raw: 'Item: TH-2026', qty: 2, price: 5000 },
      { raw: 'Item: JP-1042', qty: 3, price: 3000 },
    ]);
  };

  const formulaMap = {
    array: '=ARRAYFORMULA(IF(A2:A="", "", B2:B * C2:C))',
    regex: '=ARRAYFORMULA(IF(A2:A="", "", REGEXEXTRACT(A2:A, "[A-Z]{2}-\\d{4}")))',
    split: '=ARRAYFORMULA(IF(A2:A="", "", SPLIT(A2:A, ": ")))',
  };

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
          <Layers className="h-3.5 w-3.5 text-emerald-600" />
          <span>Interactive: ARRAYFORMULA + REGEX + SPLIT (เพิ่มแถวแล้วคำนวณอัตโนมัติ)</span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={addRow}
            disabled={rows.length >= 4}
            className="rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-40"
          >
            + จำลองแถวใหม่จาก Form
          </button>
          {rows.length > 2 && (
            <button
              type="button"
              onClick={resetRows}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600"
            >
              รีเซ็ต
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {[
          { id: 'array' as const, label: 'คำนวณยอด (B*C)' },
          { id: 'regex' as const, label: 'REGEXEXTRACT รหัส' },
          { id: 'split' as const, label: 'SPLIT แยกคอลัมน์' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`rounded-lg px-3 py-1.5 font-semibold transition ${
              mode === tab.id
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-emerald-200 bg-white px-3.5 py-2 font-mono text-xs text-emerald-950">
        D2 (สูตรเดียวทั้งคอลัมน์): {formulaMap[mode]}
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full border-collapse text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="px-3 py-1.5">A (Raw Note)</th>
              <th className="px-3 py-1.5 text-right">B (Qty)</th>
              <th className="px-3 py-1.5 text-right">C (Price)</th>
              <th className="px-3 py-1.5 text-emerald-700">D (Spill Result)</th>
              {mode === 'split' && <th className="px-3 py-1.5 text-emerald-700">E (Spill Col 2)</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r, idx) => {
              const codeMatch = r.raw.match(/[A-Z]{2}-\d{4}/)?.[0] ?? '';
              const splitParts = r.raw.split(': ');
              return (
                <tr key={idx} className="text-slate-800">
                  <td className="px-3 py-1.5">{r.raw}</td>
                  <td className="px-3 py-1.5 text-right">{r.qty}</td>
                  <td className="px-3 py-1.5 text-right">{r.price.toLocaleString()}</td>
                  <td className="px-3 py-1.5 font-bold text-emerald-700">
                    {mode === 'array'
                      ? `฿${(r.qty * r.price).toLocaleString()}`
                      : mode === 'regex'
                      ? codeMatch
                      : splitParts[0]}
                  </td>
                  {mode === 'split' && (
                    <td className="px-3 py-1.5 font-bold text-emerald-700">{splitParts[1]}</td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function InteractiveLab({ id }: { id: InteractiveWidgetId }) {
  if (id === 'freeze-panes') return <FreezePanesLab />;
  if (id === 'custom-format-lab') return <CustomFormatLab />;
  if (id === 'shortcut-quiz') return <ShortcutQuizLab />;
  if (id === 'cell-ref') return <CellRefLab />;
  if (id === 'xlookup-sandbox') return <XlookupSandbox />;
  if (id === 'conditional-format-lab') return <ConditionalFormatLab />;
  if (id === 'pivot-chart-sim') return <PivotChartSim />;
  if (id === 'sheets-query-lab') return <SheetsQueryLab />;
  if (id === 'sheets-array-lab') return <SheetsArrayLab />;
  return null;
}
