import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Lightbulb,
  Play,
} from 'lucide-react';
import { InteractiveLab } from './InteractiveLabs';
import type { KnowledgeSection, OsPlatform } from '../types/knowledge';

interface ModuleContentBlockProps {
  section: KnowledgeSection;
  os: OsPlatform;
  hidePractice?: boolean;
}

const INITIAL_TABLE_ROWS = 6;

const INLINE_TOKEN_RE =
  /(#[A-Z0-9/]+[!?]?|=[A-Z0-9_]+\([^)]*\)|(?:Ctrl|Cmd|Control|Alt|Option|Shift|Fn)(?:\s*\+\s*(?:Ctrl|Cmd|Control|Alt|Option|Shift|Fn|Arrow|Space|Enter|Return|PgUp|PgDn|F[1-9][0-2]?|[A-Z0-9~!@#$%^&*+-=;:`]))+|\$[A-Z]+\$?\d+|[A-Z]+\$\d+)/g;

function renderInlineTokens(text: string) {
  const parts = text.split(INLINE_TOKEN_RE);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('#')) {
      return (
        <code
          key={i}
          className="mx-0.5 rounded bg-rose-50 px-1.5 py-0.5 font-mono text-[13px] font-semibold text-rose-700"
        >
          {part}
        </code>
      );
    }
    if (part.startsWith('=') || part.includes('$')) {
      return (
        <code
          key={i}
          className="mx-0.5 rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[13px] font-semibold text-emerald-800"
        >
          {part}
        </code>
      );
    }
    if (/^(Ctrl|Cmd|Control|Alt|Option|Shift|Fn)\s*\+/.test(part)) {
      return (
        <kbd
          key={i}
          className="mx-0.5 inline-block rounded-md border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[12px] font-semibold text-slate-800 shadow-[0_1px_0_0_rgba(15,23,42,0.12)]"
        >
          {part}
        </kbd>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function FormattedPoint({ text }: { text: string }) {
  const colonIdx = text.indexOf(':');
  const hasLeadLabel = colonIdx > 0 && colonIdx <= 42 && !text.slice(0, colonIdx).includes('http');

  if (hasLeadLabel) {
    const lead = text.slice(0, colonIdx);
    const rest = text.slice(colonIdx + 1).trim();
    return (
      <>
        <strong className="font-semibold text-slate-900">
          {renderInlineTokens(lead)}:
        </strong>{' '}
        <span className="text-slate-700">{renderInlineTokens(rest)}</span>
      </>
    );
  }

  return <span className="text-slate-700">{renderInlineTokens(text)}</span>;
}

export function ModuleContentBlock({
  section,
  os,
  hidePractice = false,
}: ModuleContentBlockProps) {
  const [showAllRows, setShowAllRows] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const totalRows = section.table?.rows.length ?? 0;
  const visibleRows =
    section.table && !showAllRows
      ? section.table.rows.slice(0, INITIAL_TABLE_ROWS)
      : section.table?.rows ?? [];

  const handleCopyFormula = () => {
    if (!section.formulaHighlight) return;
    void navigator.clipboard?.writeText(section.formulaHighlight);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const derivedExample = section.example
    ? section.example
    : section.practiceExercise && section.practiceExercise.sampleRows.length > 0
    ? {
        label: section.practiceExercise.title,
        input: section.practiceExercise.sampleHeaders
          .map((h, i) => `${h}: ${section.practiceExercise!.sampleRows[0][i] ?? ''}`)
          .join(' | '),
        formula: section.formulaHighlight || section.practiceExercise.steps[0] || '',
        output: section.practiceExercise.steps[section.practiceExercise.steps.length - 1] ?? '',
      }
    : section.table && section.table.rows.length > 0
    ? {
        label: `${section.table.headers[0]}: ${section.table.rows[0][0]}`,
        input: section.table.rows[0][0] ?? '',
        formula: section.table.rows[0][1] ?? '',
        output: section.table.rows[0][section.table.rows[0].length - 1] ?? '',
      }
    : null;

  const tipText =
    section.proTip ||
    'เลือก OS (Windows / Mac) ที่มุมขวาบนให้ตรงกับเครื่องที่ใช้ เพื่อดูคีย์ลัดเฉพาะของคุณได้ทันทีโดยไม่สับสน';

  return (
    <section id={section.id} className="space-y-6">
      {/* Core Concept */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {section.title}
          </h2>
          <p className="text-[15px] leading-7 text-slate-600">
            {section.summary}
          </p>
        </div>

        {section.formulaHighlight && (
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-4 py-2">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Formula / Rule
              </span>
              <button
                type="button"
                onClick={handleCopyFormula}
                className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:bg-slate-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    <span>คัดลอกแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="px-4 py-3.5 font-mono text-xs leading-relaxed font-medium text-emerald-300 break-all sm:text-sm">
              {section.formulaHighlight}
            </div>
          </div>
        )}

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5">
          <ul className="space-y-2.5">
            {section.keyPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[14px] leading-7 sm:text-[15px]"
              >
                <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                  {idx + 1}
                </span>
                <div>
                  <FormattedPoint text={point} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Concrete Example Block (shown for every section) */}
      {derivedExample && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
              ตัวอย่าง (Example){derivedExample.label ? ` · ${derivedExample.label}` : ''}
            </span>
          </div>
          <div className="grid gap-2 text-xs sm:grid-cols-3">
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <div className="text-[10px] font-semibold text-slate-400 uppercase">ข้อมูล / สถานการณ์</div>
              <div className="mt-0.5 font-mono text-slate-700 break-words">{derivedExample.input}</div>
            </div>
            <div className="rounded-lg bg-emerald-50/70 px-3 py-2">
              <div className="text-[10px] font-semibold text-emerald-700 uppercase">คำสั่ง / สูตร</div>
              <div className="mt-0.5 font-mono font-semibold text-emerald-950 break-words">{derivedExample.formula}</div>
            </div>
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <div className="text-[10px] font-semibold text-slate-400 uppercase">ผลลัพธ์ / ประโยชน์</div>
              <div className="mt-0.5 text-slate-700 break-words">{derivedExample.output}</div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Lab (if available) */}
      {section.interactiveId && <InteractiveLab id={section.interactiveId} />}

      {/* Reference Table */}
      {section.table && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    {section.table.headers.map((header, i) => {
                      const isWinCol = header.toLowerCase().includes('win');
                      const isMacCol = header.toLowerCase().includes('mac');
                      if (os === 'win' && isMacCol) return null;
                      if (os === 'mac' && isWinCol) return null;
                      return (
                        <th key={i} className="px-4 py-3.5">
                          {header}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleRows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="transition hover:bg-emerald-50/30"
                    >
                      {row.map((cell, cIdx) => {
                        const header = section.table?.headers[cIdx] ?? '';
                        const lowerHeader = header.toLowerCase();
                        const isWinCol = lowerHeader.includes('win');
                        const isMacCol = lowerHeader.includes('mac');
                        const isSyntaxCol = lowerHeader.includes('syntax');
                        if (os === 'win' && isMacCol) return null;
                        if (os === 'mac' && isWinCol) return null;

                        return (
                          <td
                            key={cIdx}
                            className={`px-4 py-3.5 align-top leading-6 ${
                              cIdx === 0
                                ? 'font-semibold text-slate-900'
                                : 'text-slate-600'
                            }`}
                          >
                            {isWinCol || isMacCol ? (
                              <kbd className="inline-block rounded-md border border-slate-200 bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-800">
                                {cell}
                              </kbd>
                            ) : isSyntaxCol ? (
                              <code className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-xs font-medium text-emerald-900">
                                {cell}
                              </code>
                            ) : (
                              renderInlineTokens(cell)
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalRows > INITIAL_TABLE_ROWS && (
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="flex w-full items-center justify-center gap-1.5 border-t border-slate-100 bg-slate-50/80 py-3 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                {showAllRows ? (
                  <>
                    <ChevronUp className="h-4 w-4" />
                    <span>ย่อตาราง</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" />
                    <span>ดูเพิ่มเติมอีก {totalRows - INITIAL_TABLE_ROWS} รายการ</span>
                  </>
                )}
              </button>
            )}
          </div>
      )}

      {/* Collapsible Practice Lab */}
      {!hidePractice && section.practiceExercise && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70">
          <button
            type="button"
            onClick={() => setPracticeOpen((prev) => !prev)}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-slate-100/70"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <Play className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[11px] font-bold tracking-wide text-emerald-700 uppercase">
                  Practice Lab · ลองทำจริง
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {section.practiceExercise.title}
                </div>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700">
              {practiceOpen ? 'ซ่อน' : 'เปิดแบบฝึกหัด'}
              {practiceOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          {practiceOpen && (
            <div className="space-y-5 border-t border-slate-200 bg-white px-5 py-5">
              <div>
                <div className="mb-2 text-xs font-semibold text-slate-500">
                  ข้อมูลตัวอย่าง (Sample Data):
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full border-collapse text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        {section.practiceExercise.sampleHeaders.map((h, i) => (
                          <th key={i} className="px-3.5 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {section.practiceExercise.sampleRows.map((r, rIdx) => (
                        <tr key={rIdx}>
                          {r.map((c, cIdx) => (
                            <td key={cIdx} className="px-3.5 py-2.5 text-slate-800">
                              {c}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold text-slate-500">
                  ทำตามทีละขั้น:
                </div>
                <ol className="space-y-3">
                  {section.practiceExercise.steps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-700"
                    >
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <div>{renderInlineTokens(step)}</div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="flex items-start gap-3 rounded-xl border-l-4 border-amber-400 bg-amber-50/70 px-4 py-3.5 text-sm leading-6 text-amber-950">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <div>
          <strong className="font-semibold">Tip: </strong>
          {renderInlineTokens(tipText)}
        </div>
      </div>
    </section>
  );
}
