import { useMemo, useState } from 'react';
import { ArrowLeftRight, CheckCircle2, FileSpreadsheet, Search, Table2 } from 'lucide-react';
import {
  EXCEL_VS_SHEETS_FEATURES,
  FORMULA_SHORTCUT_TRANSLATOR,
} from '../data/sheetsKnowledge';

export function CompareView() {
  const [filter, setFilter] = useState('');

  const filteredTranslator = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return FORMULA_SHORTCUT_TRANSLATOR;
    return FORMULA_SHORTCUT_TRANSLATOR.filter(
      (item) =>
        item.task.toLowerCase().includes(q) ||
        item.excel.toLowerCase().includes(q) ||
        item.sheets.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
    );
  }, [filter]);

  return (
    <div className="max-w-4xl space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-emerald-200/80 bg-white p-6 space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <ArrowLeftRight className="h-3.5 w-3.5" />
          <span>Excel 365 vs Google Sheets · Side-by-Side Guide</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          เทียบความต่าง & แปลสูตร Excel ↔ Google Sheets
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          สรุปจุดเด่น จุดต่างของคีย์ลัด/สูตร และข้อควรระวังเวลาย้ายไฟล์ทำงานระหว่าง Microsoft Excel 365 กับ Google Sheets
        </p>
      </div>

      {/* Decision Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-white p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
            <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
            <span>เลือก Microsoft Excel 365 เมื่อ...</span>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>ข้อมูลใหญ่มาก (หลักแสนถึงล้านแถว) หรือไฟล์มีสูตรคำนวณหนักๆ</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>ต้องรวมไฟล์หลายสิบไฟล์ในโฟลเดอร์ด้วย Power Query & Power Pivot</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>งานบัญชี/งบการเงินที่ต้องคุม Page Setup และ Print PDF เป๊ะทุกหน้า</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-white p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-teal-900">
            <Table2 className="h-4 w-4 text-teal-600" />
            <span>เลือก Google Sheets เมื่อ...</span>
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
              <span>ทีมหลายคนต้องแก้ไขไฟล์พร้อมกันแบบ Real-time + ใช้ Filter Views</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
              <span>เชื่อมข้อมูลจาก Google Forms, เว็บ, หรือดึงข้ามไฟล์ด้วย IMPORTRANGE + QUERY</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
              <span>ต้องการ Automation บนคลาวด์ด้วย Apps Script (แจ้งเตือน LINE/Slack/Email)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Feature Comparison Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-900">
          1. เปรียบเทียบความสามารถหลัก
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs text-slate-500">
                <th className="px-4 py-3 font-semibold">หัวข้อ</th>
                <th className="px-4 py-3 font-semibold">Microsoft Excel 365</th>
                <th className="px-4 py-3 font-semibold">Google Sheets</th>
                <th className="px-4 py-3 font-semibold">จุดเด่น</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {EXCEL_VS_SHEETS_FEATURES.map((row) => (
                <tr key={row.topic} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5 font-semibold text-slate-900 align-top">
                    {row.topic}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 align-top">
                    {row.excel}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 align-top">
                    {row.sheets}
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        row.winner === 'Excel'
                          ? 'bg-emerald-100 text-emerald-800'
                          : row.winner === 'Sheets'
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {row.winner}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Formula & Shortcut Translator */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">
            2. ตารางแปลสูตร & คีย์ลัด (Excel ↔ Google Sheets)
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="กรองคำสั่ง เช่น FILTER, Paste..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-4 py-3 font-semibold">งานที่ต้องการทำ</th>
                  <th className="px-4 py-3 font-semibold">Excel 365</th>
                  <th className="px-4 py-3 font-semibold">Google Sheets</th>
                  <th className="px-4 py-3 font-semibold">หมายเหตุ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTranslator.map((row) => (
                  <tr key={row.task} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.task}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <code className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-900">
                        {row.excel}
                      </code>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <code className="rounded bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-teal-900">
                        {row.sheets}
                      </code>
                    </td>
                    <td className="px-4 py-3 text-slate-600 align-top leading-relaxed">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
