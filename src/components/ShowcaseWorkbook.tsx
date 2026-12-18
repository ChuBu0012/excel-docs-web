import { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Lock,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

type SheetKey = 'sales' | 'summary' | 'trend';

const RAW_SALES = [
  { id: 'ORD-001', month: 'Jan', region: 'North', category: 'Laptop', qty: 2, price: 22500, status: 'Paid' },
  { id: 'ORD-002', month: 'Jan', region: 'South', category: 'Mouse', qty: 15, price: 800, status: 'Paid' },
  { id: 'ORD-003', month: 'Feb', region: 'North', category: 'Monitor', qty: 4, price: 7000, status: 'Pending' },
  { id: 'ORD-004', month: 'Feb', region: 'South', category: 'Laptop', qty: 2, price: 19000, status: 'Paid' },
  { id: 'ORD-005', month: 'Feb', region: 'Central', category: 'Monitor', qty: 3, price: 7500, status: 'Paid' },
  { id: 'ORD-006', month: 'Mar', region: 'North', category: 'Laptop', qty: 3, price: 20000, status: 'Paid' },
  { id: 'ORD-007', month: 'Mar', region: 'South', category: 'Monitor', qty: 3, price: 7200, status: 'Pending' },
  { id: 'ORD-008', month: 'Mar', region: 'Central', category: 'Laptop', qty: 2, price: 21000, status: 'Paid' },
];

const REGION_SUMMARY = [
  { region: 'North', orders: 3, total: 133000, avg: 44333, perf: 'Target Met' },
  { region: 'South', orders: 3, total: 71600, avg: 23867, perf: 'Growing' },
  { region: 'Central', orders: 2, total: 64500, avg: 32250, perf: 'Growing' },
];

const MONTHLY_TREND = [
  { month: 'Jan', total: 57000 },
  { month: 'Feb', total: 88500 },
  { month: 'Mar', total: 123600 },
];

export function ShowcaseWorkbook() {
  const [activeSheet, setActiveSheet] = useState<SheetKey>('summary');

  const maxRegion = Math.max(...REGION_SUMMARY.map((r) => r.total));

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header & Download CTA */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-emerald-200/80 bg-white p-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Real .xlsx Sample Workbook</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            ตัวอย่างไฟล์ .xlsx รวมเทคนิค Core + Native Charts
          </h1>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            ไฟล์ตัวอย่างจริง 3 ชีต ที่มี Freeze Panes, Excel Table, Data Validation,
            Conditional Formatting, สูตร $K$2 / SUMIFS / COUNTIFS / IF และ Native Excel
            Charts
          </p>
        </div>

        <a
          href="/samples/excel-365-mastery-showcase.xlsx"
          download="excel-365-mastery-showcase.xlsx"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
        >
          <Download className="h-4 w-4" />
          <span>ดาวน์โหลด .xlsx จริง</span>
        </a>
      </div>

      {/* Interactive Workbook Viewer */}
      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-xs">
        {/* Top Green Excel Bar */}
        <div className="flex items-center justify-between bg-emerald-800 px-4 py-2 text-xs text-white">
          <span className="inline-flex items-center gap-2 font-semibold">
            <FileSpreadsheet className="h-4 w-4 text-emerald-200" />
            excel-365-mastery-showcase.xlsx
          </span>
          <span className="text-[11px] text-emerald-200">
            คลิกสลับ Sheet ด้านล่างเพื่อดูเทคนิคในแต่ละชีต
          </span>
        </div>

        {/* Sheet Body */}
        <div className="p-5 sm:p-6">
          {activeSheet === 'sales' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800">
                  <Lock className="h-3 w-3" /> Freeze Panes: B2
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                  Excel Table: tblSales
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                  Data Validation: Region & Status Dropdown
                </span>
                <span className="rounded-md bg-amber-50 px-2.5 py-1 font-medium text-amber-800">
                  Absolute Ref: =G2*(1+$K$2) (VAT 7%)
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 font-semibold text-slate-700">
                      <th className="px-3 py-2">OrderID</th>
                      <th className="px-3 py-2">Month</th>
                      <th className="px-3 py-2">Region ▾</th>
                      <th className="px-3 py-2">Category</th>
                      <th className="px-3 py-2 text-right">Qty</th>
                      <th className="px-3 py-2 text-right">Price</th>
                      <th className="px-3 py-2 text-right">Subtotal (=E*F)</th>
                      <th className="px-3 py-2 text-right">Total+VAT</th>
                      <th className="px-3 py-2">Status ▾</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                    {RAW_SALES.map((r) => {
                      const sub = r.qty * r.price;
                      const vat = Math.round(sub * 1.07);
                      const isPaid = r.status === 'Paid';
                      return (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="px-3 py-2 font-semibold text-slate-900">{r.id}</td>
                          <td className="px-3 py-2 text-slate-600">{r.month}</td>
                          <td className="px-3 py-2 text-slate-700">{r.region}</td>
                          <td className="px-3 py-2 text-slate-700">{r.category}</td>
                          <td className="px-3 py-2 text-right text-slate-700">{r.qty}</td>
                          <td className="px-3 py-2 text-right text-slate-700">
                            {r.price.toLocaleString()}
                          </td>
                          <td className="px-3 py-2 text-right font-semibold text-slate-900">
                            {sub.toLocaleString()}
                          </td>
                          <td className="px-3 py-2 text-right text-emerald-700">
                            {vat.toLocaleString()}
                          </td>
                          <td className="px-3 py-2">
                            <span
                              className={`inline-flex rounded px-2 py-0.5 font-sans text-[10px] font-bold ${
                                isPaid
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {r.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSheet === 'summary' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <BarChart3 className="h-4 w-4 text-emerald-600" />
                  <span>SUMIFS / COUNTIFS / AVERAGEIFS + Column Chart</span>
                </div>
                <span className="font-mono text-[11px] text-emerald-700">
                  =SUMIFS('01_Sales_Data'!$G$2:$G$9, '01_Sales_Data'!$C$2:$C$9, A4)
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-emerald-600 text-white">
                        <th className="px-3 py-2">Region</th>
                        <th className="px-3 py-2 text-right">Orders</th>
                        <th className="px-3 py-2 text-right">Total Sales</th>
                        <th className="px-3 py-2">IF() Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                      {REGION_SUMMARY.map((r) => (
                        <tr key={r.region}>
                          <td className="px-3 py-2.5 font-sans font-semibold text-slate-900">
                            {r.region}
                          </td>
                          <td className="px-3 py-2.5 text-right text-slate-700">{r.orders}</td>
                          <td className="px-3 py-2.5 text-right font-bold text-emerald-700">
                            ฿{r.total.toLocaleString()}
                          </td>
                          <td className="px-3 py-2.5 font-sans">
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-700">
                              <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                              {r.perf}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Native BarChart Preview */}
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <div className="mb-3 text-xs font-semibold text-slate-700">
                    Total Sales by Region (THB)
                  </div>
                  <div className="flex h-36 items-end justify-around gap-4 pt-4">
                    {REGION_SUMMARY.map((r) => {
                      const pct = Math.round((r.total / maxRegion) * 100);
                      return (
                        <div key={r.region} className="flex flex-1 flex-col items-center gap-1">
                          <span className="font-mono text-[10px] font-semibold text-slate-600">
                            {(r.total / 1000).toFixed(1)}k
                          </span>
                          <div className="flex h-24 w-full items-end justify-center">
                            <div
                              className="w-12 rounded-t-md bg-emerald-600"
                              style={{ height: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-slate-700">
                            {r.region}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSheet === 'trend' && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                <span>Monthly Sales Trend (SUMIFS + Native Line Chart)</span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-emerald-600 text-white">
                        <th className="px-3 py-2">Month</th>
                        <th className="px-3 py-2 text-right">Total Sales (THB)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono text-xs">
                      {MONTHLY_TREND.map((m) => (
                        <tr key={m.month}>
                          <td className="px-3 py-2.5 font-sans font-semibold text-slate-900">
                            {m.month}
                          </td>
                          <td className="px-3 py-2.5 text-right font-bold text-emerald-700">
                            ฿{m.total.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* SVG Line Chart */}
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <div className="mb-2 text-xs font-semibold text-slate-700">
                    Monthly Sales Trend (Q1)
                  </div>
                  <svg viewBox="0 0 280 120" className="h-32 w-full">
                    <line x1="30" y1="95" x2="260" y2="95" stroke="#cbd5e1" strokeWidth="1" />
                    <polyline
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points="55,75 145,50 235,20"
                    />
                    {[
                      { x: 55, y: 75, label: 'Jan', val: '57k' },
                      { x: 145, y: 50, label: 'Feb', val: '88.5k' },
                      { x: 235, y: 20, label: 'Mar', val: '123.6k' },
                    ].map((pt) => (
                      <g key={pt.label}>
                        <circle cx={pt.x} cy={pt.y} r="4.5" fill="#059669" stroke="#fff" strokeWidth="1.5" />
                        <text x={pt.x} y={pt.y - 8} textAnchor="middle" fontSize="10" fill="#065f46" fontWeight="bold">
                          {pt.val}
                        </text>
                        <text x={pt.x} y="110" textAnchor="middle" fontSize="10" fill="#475569">
                          {pt.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Excel Sheet Tabs */}
        <div className="flex items-center gap-1 border-t border-slate-200 bg-slate-100 px-3 py-1.5">
          {[
            { id: 'sales' as SheetKey, label: '01_Sales_Data' },
            { id: 'summary' as SheetKey, label: '02_Summary_Formulas' },
            { id: 'trend' as SheetKey, label: '03_Monthly_Trend_Chart' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSheet(tab.id)}
              className={`rounded px-3 py-1 font-mono text-xs transition ${
                activeSheet === tab.id
                  ? 'border-b-2 border-emerald-600 bg-white font-bold text-emerald-700 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
