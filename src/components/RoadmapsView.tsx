import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Map,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { WORK_ROADMAPS } from '../data/roadmapsData';

interface RoadmapsViewProps {
  onNavigateLesson: (platform: 'excel' | 'sheets', moduleId: string, sectionId: string) => void;
}

type ToolFilter = 'both' | 'excel' | 'sheets';

const STORAGE_KEY = 'spreadsheet-mastery-roadmap-progress-v1';

function loadSavedProgress(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, boolean>;
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return {};
}

export function RoadmapsView({ onNavigateLesson }: RoadmapsViewProps) {
  const [activeTrackId, setActiveTrackId] = useState<string>(WORK_ROADMAPS[0].id);
  const [toolFilter, setToolFilter] = useState<ToolFilter>('both');
  const [completed, setCompleted] = useState<Record<string, boolean>>(loadSavedProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage write errors
    }
  }, [completed]);

  const activeTrack = WORK_ROADMAPS.find((r) => r.id === activeTrackId) ?? WORK_ROADMAPS[0];

  const toggleStep = (stepId: string) => {
    setCompleted((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const resetActiveTrack = () => {
    setCompleted((prev) => {
      const next = { ...prev };
      for (const s of activeTrack.steps) {
        delete next[s.id];
      }
      return next;
    });
  };

  const totalAllSteps = WORK_ROADMAPS.reduce((acc, r) => acc + r.steps.length, 0);
  const doneAllSteps = WORK_ROADMAPS.reduce(
    (acc, r) => acc + r.steps.filter((s) => completed[s.id]).length,
    0
  );

  const trackDoneCount = activeTrack.steps.filter((s) => completed[s.id]).length;
  const trackPct = Math.round((trackDoneCount / activeTrack.steps.length) * 100);

  return (
    <div className="max-w-4xl space-y-7">
      {/* Header */}
      <div className="rounded-2xl border border-emerald-200/80 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <Map className="h-3.5 w-3.5" />
              <span>Work Roadmaps · เรียนตามโจทย์งานจริง</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              เส้นทางทักษะตามสายงาน (Task-Based Roadmaps)
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              เลือกโจทย์งานที่กำลังทำอยู่ เช็กสิ่งที่ต้องรู้ทีละขั้น พร้อมกดกระโดดไปบทเรียนและ Interactive Lab ที่เกี่ยวข้องได้ทันที
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-right">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">
              ความคืบหน้ารวม
            </div>
            <div className="font-mono text-lg font-bold text-emerald-700">
              {doneAllSteps} / {totalAllSteps} ขั้น
            </div>
          </div>
        </div>

        {/* 4 Track Selector Pills (Compact above the fold) */}
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_ROADMAPS.map((track) => {
            const done = track.steps.filter((s) => completed[s.id]).length;
            const pct = Math.round((done / track.steps.length) * 100);
            const isSelected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrackId(track.id)}
                className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500'
                    : 'border-slate-200 bg-slate-50/60 hover:border-emerald-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="truncate text-xs font-bold text-slate-900">{track.title}</span>
                  <span className="shrink-0 rounded-full bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                    {done}/{track.steps.length}
                  </span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Track Detail */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                {activeTrack.badge}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {activeTrack.estimatedTime}
              </span>
              <span className="font-mono text-xs font-semibold text-emerald-700">
                · สำเร็จแล้ว {trackPct}%
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">{activeTrack.title}</h2>
            <p className="text-xs leading-relaxed text-slate-600">
              <strong className="text-slate-800">ผลลัพธ์ที่ได้:</strong> {activeTrack.outcome}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Tool Filter */}
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs">
              {[
                { id: 'both' as ToolFilter, label: 'Excel + Sheets' },
                { id: 'excel' as ToolFilter, label: 'Excel 365' },
                { id: 'sheets' as ToolFilter, label: 'Google Sheets' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setToolFilter(t.id)}
                  className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                    toolFilter === t.id
                      ? 'bg-white text-emerald-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {trackDoneCount > 0 && (
              <button
                type="button"
                onClick={resetActiveTrack}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                title="รีเซ็ตความคืบหน้าของสายงานนี้"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>รีเซ็ต</span>
              </button>
            )}
          </div>
        </div>

        {/* Steps Checklist */}
        <div className="space-y-3">
          {activeTrack.steps.map((step, idx) => {
            const isDone = Boolean(completed[step.id]);
            return (
              <div
                key={step.id}
                className={`rounded-2xl border bg-white p-5 transition ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    className="mt-0.5 shrink-0 text-emerald-600 transition hover:scale-105"
                    aria-label={`Mark step ${idx + 1} as ${isDone ? 'incomplete' : 'complete'}`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <Circle className="h-6 w-6 text-slate-300 hover:text-emerald-500" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1 space-y-3">
                    <div>
                      <div className="text-xs font-bold text-emerald-700">
                        STEP {idx + 1}
                      </div>
                      <h3
                        className={`text-base font-bold ${
                          isDone ? 'text-slate-500 line-through' : 'text-slate-900'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {step.goal}
                      </p>
                    </div>

                    {/* Tool Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {step.keyTools.map((tool) => (
                        <code
                          key={tool}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700"
                        >
                          {tool}
                        </code>
                      ))}
                    </div>

                    {/* Excel / Sheets Implementation Cards */}
                    <div
                      className={`grid gap-3 ${
                        toolFilter === 'both' ? 'sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {(toolFilter === 'both' || toolFilter === 'excel') && (
                        <div className="flex flex-col justify-between rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3.5 space-y-2.5">
                          <div className="space-y-1">
                            <div className="text-[11px] font-bold tracking-wide text-emerald-800 uppercase">
                              Microsoft Excel 365
                            </div>
                            <p className="text-xs leading-relaxed text-slate-700">
                              {step.excelTip}
                            </p>
                          </div>
                          {step.excelLink && (
                            <button
                              type="button"
                              onClick={() =>
                                onNavigateLesson(
                                  'excel',
                                  step.excelLink!.moduleId,
                                  step.excelLink!.sectionId
                                )
                              }
                              className="inline-flex w-fit items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition"
                            >
                              <Sparkles className="h-3 w-3 text-emerald-600" />
                              <span>{step.excelLink.label}</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      )}

                      {(toolFilter === 'both' || toolFilter === 'sheets') && (
                        <div className="flex flex-col justify-between rounded-xl border border-teal-200/80 bg-teal-50/40 p-3.5 space-y-2.5">
                          <div className="space-y-1">
                            <div className="text-[11px] font-bold tracking-wide text-teal-800 uppercase">
                              Google Sheets
                            </div>
                            <p className="text-xs leading-relaxed text-slate-700">
                              {step.sheetsTip}
                            </p>
                          </div>
                          {step.sheetsLink && (
                            <button
                              type="button"
                              onClick={() =>
                                onNavigateLesson(
                                  'sheets',
                                  step.sheetsLink!.moduleId,
                                  step.sheetsLink!.sectionId
                                )
                              }
                              className="inline-flex w-fit items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-800 border border-teal-200 hover:bg-teal-100 transition"
                            >
                              <Sparkles className="h-3 w-3 text-teal-600" />
                              <span>{step.sheetsLink.label}</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
