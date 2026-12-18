import { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  Copy,
  FileSpreadsheet,
  FunctionSquare,
  Keyboard,
  Map,
  Sliders,
  Sparkles,
  Table2,
  Zap,
} from 'lucide-react';
import type { KnowledgePlatform, OsPlatform } from '../types/knowledge';

interface LandingPageProps {
  os: OsPlatform;
  onSelectPlatform: (platform: KnowledgePlatform) => void;
  onOpenCheatsheet: (platform: 'excel' | 'sheets') => void;
  onOpenShowcase: () => void;
}

const HERO_DEMOS = [
  {
    id: 'xlookup',
    tab: 'XLOOKUP (Excel 365)',
    badge: 'Excel 365',
    formula: '=XLOOKUP("E002", $B$2:$B$4, $A$2:$A$4, "ไม่พบรหัส")',
    note: 'ค้นหาได้ทั้งซ้ายและขวา ไม่ต้องนับเลขคอลัมน์เหมือน VLOOKUP',
    rows: [
      { col1: 'Somchai', col2: 'E001', col3: 'Sales', active: false },
      { col1: 'Suda', col2: 'E002', col3: 'Finance', active: true },
      { col1: 'Niran', col2: 'E003', col3: 'IT', active: false },
    ],
    result: '→ "Suda" (ดึงชื่อจากคอลัมน์ซ้ายได้ทันที)',
  },
  {
    id: 'query',
    tab: 'QUERY (Google Sheets)',
    badge: 'Google Sheets',
    formula: '=QUERY(A1:D6, "SELECT B, SUM(D) WHERE C=\'Paid\' GROUP BY B", 1)',
    note: 'เขียนคำสั่งคล้าย SQL สรุปและกรองข้อมูลอัปเดตสดในสูตรเดียว',
    rows: [
      { col1: 'North', col2: '฿105,000', col3: '2 orders', active: true },
      { col1: 'Central', col2: '฿32,000', col3: '1 order', active: false },
      { col1: 'South', col2: '฿28,000', col3: '1 order', active: false },
    ],
    result: '→ สรุปยอด Paid แยกตาม Region อัตโนมัติ',
  },
  {
    id: 'array',
    tab: 'ARRAYFORMULA',
    badge: 'Google Sheets',
    formula: '=ARRAYFORMULA(IF(A2:A="", "", B2:B * C2:C))',
    note: 'เขียนสูตรเดียวที่แถว 2 แล้วคำนวณไหลลงแถวใหม่จาก Google Forms ทันที',
    rows: [
      { col1: 'Laptop x 2', col2: '฿22,500', col3: '฿45,000', active: true },
      { col1: 'Monitor x 4', col2: '฿7,000', col3: '฿28,000', active: true },
      { col1: '(แถวใหม่)', col2: '...', col3: 'Auto-calc ✓', active: false },
    ],
    result: '→ ไม่ต้องคอยลากสูตรลงมาใหม่ตลอดไป',
  },
];

export function LandingPage({
  os,
  onSelectPlatform,
  onOpenCheatsheet,
  onOpenShowcase,
}: LandingPageProps) {
  const [demoIdx, setDemoIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const demo = HERO_DEMOS[demoIdx];

  const handleCopy = () => {
    void navigator.clipboard?.writeText(demo.formula);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-14 py-4 sm:py-8">
      {/* Hero Section (Elysia-inspired 2-column Hero + Live Formula Preview) */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1 text-xs font-semibold text-emerald-800">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>
              Excel 365 &amp; Google Sheets · Auto-detected{' '}
              {os === 'mac' ? 'Mac (⌘)' : os === 'win' ? 'Windows (Ctrl)' : 'Win + Mac'}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
            คู่มือ <span className="text-emerald-600">Excel &amp; Sheets</span>{' '}
            ฉบับทำงานจริง
          </h1>

          <p className="max-w-xl text-base leading-7 text-slate-600">
            รวมทุกเรื่องที่ต้องใช้ตั้งแต่พื้นฐาน, คีย์ลัด Win/Mac, สูตรยุคใหม่ (
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800">
              XLOOKUP
            </code>
            ,{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800">
              QUERY
            </code>
            ,{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-800">
              Power Query
            </code>
            ) พร้อม Interactive Labs และ Roadmap ตามสายงาน
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectPlatform('excel')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <span>เริ่มเรียน Excel 365</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onSelectPlatform('sheets')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:text-emerald-800"
            >
              <span>เริ่มเรียน Google Sheets</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectPlatform('roadmaps')}
              className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-emerald-700 hover:underline"
            >
              <Map className="h-4 w-4" />
              <span>ดู Work Roadmaps →</span>
            </button>
          </div>
        </div>

        {/* Interactive Formula Preview Card */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-slate-100 shadow-lg">
            {/* Tabs */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-3 py-2">
              <div className="flex flex-wrap gap-1">
                {HERO_DEMOS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDemoIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                      demoIdx === idx
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {item.tab}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-700"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Code / Formula */}
            <div className="space-y-4 p-5">
              <div className="rounded-xl bg-slate-950/80 p-3.5 font-mono text-xs leading-relaxed text-emerald-300 break-all">
                {demo.formula}
              </div>

              {/* Mini Output Table */}
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
                <table className="w-full text-left font-mono text-xs">
                  <tbody className="divide-y divide-slate-800/80">
                    {demo.rows.map((r, i) => (
                      <tr
                        key={i}
                        className={r.active ? 'bg-emerald-950/50 text-emerald-200' : 'text-slate-400'}
                      >
                        <td className="px-3 py-2 font-semibold">{r.col1}</td>
                        <td className="px-3 py-2">{r.col2}</td>
                        <td className="px-3 py-2 text-right">{r.col3}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-emerald-400">{demo.result}</span>
                <span className="text-slate-400">{demo.note}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start 4 Steps (Inspired by elysiajs.com/quick-start.html) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
              Quick Start
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl">
              เริ่มต้นใช้งานเว็บนี้ใน 4 ขั้นตอน
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            กด <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold">⌘K</kbd> หรือ <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold">Ctrl+K</kbd> เพื่อค้นหาสูตรได้จากทุกหน้า
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              title: 'เลือกเครื่องมือที่ใช้',
              desc: 'สลับระหว่าง Excel 365 และ Google Sheets จากแถบด้านบนได้ทันที',
              action: 'เปิด Excel 365 →',
              onClick: () => onSelectPlatform('excel'),
            },
            {
              step: '02',
              title: 'เลือก Roadmap ตามงาน',
              desc: 'เช่น Clean Data, ทำ Dashboard หรือรวมไฟล์ข้ามชีต พร้อมช่องติ๊กจำความคืบหน้า',
              action: 'เปิด Work Roadmaps →',
              onClick: () => onSelectPlatform('roadmaps'),
            },
            {
              step: '03',
              title: 'ทดลองใน Interactive Lab',
              desc: 'กดลอง Freeze Panes, XLOOKUP, QUERY, Conditional Format ได้บนหน้าเว็บเลย',
              action: 'ลอง QUERY Lab →',
              onClick: () => onSelectPlatform('sheets'),
            },
            {
              step: '04',
              title: 'เปิด Cheatsheet ตอนทำงาน',
              desc: 'รวมสูตรพร้อมปุ่ม Copy และคีย์ลัดตรงกับ OS ของคุณ (Win / Mac)',
              action: 'เปิด Cheatsheet →',
              onClick: () => onOpenCheatsheet('excel'),
            },
          ].map((item) => (
            <button
              key={item.step}
              type="button"
              onClick={item.onClick}
              className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 text-left transition hover:border-emerald-400 hover:bg-white"
            >
              <div>
                <div className="font-mono text-xs font-bold text-emerald-700">
                  STEP {item.step}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">{item.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
              <div className="mt-3 text-xs font-semibold text-emerald-700 group-hover:underline">
                {item.action}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          มีอะไรอยู่ในคลังความรู้นี้บ้าง?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: FileSpreadsheet,
              title: 'Excel 365 (7 Modules)',
              desc: 'ตั้งแต่ Grid, Custom Format, XLOOKUP, Dynamic Arrays จนถึง Power Query, DAX และ Python',
              onClick: () => onSelectPlatform('excel'),
            },
            {
              icon: Table2,
              title: 'Google Sheets (6 Modules)',
              desc: 'Smart Chips, ARRAYFORMULA, REGEX*, SPARKLINE, QUERY/IMPORTRANGE และ Apps Script',
              onClick: () => onSelectPlatform('sheets'),
            },
            {
              icon: Sliders,
              title: '9 Interactive Labs',
              desc: 'จำลอง Freeze Panes, $A$1, XLOOKUP, Conditional Format, PivotChart และ QUERY SQL',
              onClick: () => onSelectPlatform('excel'),
            },
            {
              icon: Map,
              title: '4 Task Work Roadmaps',
              desc: 'Checklist ตามโจทย์งานจริง: Data Cleaning, Visualization, Consolidation, Automation',
              onClick: () => onSelectPlatform('roadmaps'),
            },
            {
              icon: ArrowLeftRight,
              title: 'Excel ↔ Sheets Translator',
              desc: 'เทียบความต่างและตารางแปลสูตร/คีย์ลัดระหว่าง Excel กับ Google Sheets',
              onClick: () => onSelectPlatform('compare'),
            },
            {
              icon: Zap,
              title: 'Cheatsheet & ไฟล์ .xlsx จริง',
              desc: 'รวมสูตรพร้อมคัดลอก, คีย์ลัด Win/Mac และดาวน์โหลดไฟล์ .xlsx ตัวอย่างจริงไปแกะสูตร',
              onClick: onOpenShowcase,
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <button
                key={feat.title}
                type="button"
                onClick={feat.onClick}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-emerald-400 hover:shadow-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{feat.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{feat.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Footer Quick Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <FunctionSquare className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-emerald-950">
              รีบใช้งานตอนนี้? เปิดหน้า Cheatsheet ได้เลย
            </div>
            <div className="text-xs text-slate-600">
              รวมสูตรและคีย์ลัดที่ใช้บ่อยที่สุด คัดลอกไปวางได้ทันที
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenCheatsheet('excel')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <Keyboard className="h-3.5 w-3.5" />
            <span>สูตร &amp; คีย์ลัด Excel</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenCheatsheet('sheets')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            <Keyboard className="h-3.5 w-3.5" />
            <span>สูตร &amp; คีย์ลัด Sheets</span>
          </button>
        </div>
      </section>
    </div>
  );
}
