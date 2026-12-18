import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  FileSpreadsheet,
  FunctionSquare,
  GraduationCap,
  Keyboard,
  Map,
  Menu,
  Paintbrush,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { OsToggle } from './components/OsToggle';
import { ModuleContentBlock } from './components/ModuleContentBlock';
import { ShowcaseWorkbook } from './components/ShowcaseWorkbook';
import { FormulasShortcutsPage } from './components/FormulasShortcutsPage';
import { CompareView } from './components/CompareView';
import { RoadmapsView } from './components/RoadmapsView';
import { LandingPage } from './components/LandingPage';
import {
  CUSTOM_FORMATS_CATALOG,
  ERRORS_CATALOG,
  EXCEL_MODULES,
  FORMULAS_CATALOG,
  SHORTCUTS_CATALOG,
} from './data/excelKnowledge';
import {
  SHEETS_ERRORS_CATALOG,
  SHEETS_FORMULAS_CATALOG,
  SHEETS_MODULES,
  SHEETS_SHORTCUTS_CATALOG,
} from './data/sheetsKnowledge';
import type { KnowledgePlatform, OsPlatform } from './types/knowledge';

type ActiveView = 'overview' | 'cheatsheet' | 'showcase' | string;
type OverviewTab = 'roadmap' | 'formats-errors';

const OS_STORAGE_KEY = 'spreadsheet-mastery-os-v1';

function detectOsPlatform(): OsPlatform {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return 'both';
  }
  try {
    const saved = window.localStorage.getItem(OS_STORAGE_KEY);
    if (saved === 'win' || saved === 'mac' || saved === 'both') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const rawPlatform = (
    nav.userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    ''
  ).toLowerCase();

  if (rawPlatform.includes('mac')) return 'mac';
  if (rawPlatform.includes('win')) return 'win';
  return 'both';
}

export function App() {
  const [platform, setPlatform] = useState<KnowledgePlatform>('home');
  const [os, setOs] = useState<OsPlatform>(detectOsPlatform);

  const handleOsChange = (next: OsPlatform) => {
    setOs(next);
    try {
      window.localStorage.setItem(OS_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };
  const [activeId, setActiveId] = useState<ActiveView>('overview');
  const [overviewTab, setOverviewTab] = useState<OverviewTab>('roadmap');
  const [sectionIdx, setSectionIdx] = useState<number>(0);
  const [expandedModules, setExpandedModules] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setQuery('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  const isSheets = platform === 'sheets';
  const currentModules = isSheets ? SHEETS_MODULES : EXCEL_MODULES;
  const currentErrors = isSheets ? SHEETS_ERRORS_CATALOG : ERRORS_CATALOG;

  const activeModule = useMemo(
    () => currentModules.find((m) => m.id === activeId) ?? null,
    [currentModules, activeId]
  );

  const switchPlatform = (next: KnowledgePlatform) => {
    setPlatform(next);
    setActiveId('overview');
    setOverviewTab('roadmap');
    setSectionIdx(0);
    setQuery('');
    setSearchOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToLesson = (
    targetPlatform: 'excel' | 'sheets',
    moduleId: string,
    sectionId: string
  ) => {
    const mods = targetPlatform === 'sheets' ? SHEETS_MODULES : EXCEL_MODULES;
    const mod = mods.find((m) => m.id === moduleId);
    const secIndex = mod ? Math.max(0, mod.sections.findIndex((s) => s.id === sectionId)) : 0;
    setPlatform(targetPlatform);
    setActiveId(moduleId);
    setSectionIdx(secIndex);
    setQuery('');
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setExpandedModules([moduleId]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentSection = activeModule
    ? activeModule.sections[sectionIdx] ?? activeModule.sections[0]
    : null;

  const selectView = (id: ActiveView, secIndex = 0) => {
    setActiveId(id);
    setSectionIdx(secIndex);
    setQuery('');
    if (id !== 'overview' && id !== 'showcase' && id !== 'cheatsheet') {
      setExpandedModules([id]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleModuleExpand = (id: string) => {
    setExpandedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const allLessons = [
      ...EXCEL_MODULES.flatMap((m) =>
        m.sections.map((s) => ({
          platform: 'excel' as const,
          moduleId: m.id,
          moduleNumber: m.number,
          moduleTitle: m.shortTitle,
          sectionId: s.id,
          title: s.title,
          summary: s.summary,
        }))
      ),
      ...SHEETS_MODULES.flatMap((m) =>
        m.sections.map((s) => ({
          platform: 'sheets' as const,
          moduleId: m.id,
          moduleNumber: m.number,
          moduleTitle: m.shortTitle,
          sectionId: s.id,
          title: s.title,
          summary: s.summary,
        }))
      ),
    ];

    const allFormulas = [
      ...FORMULAS_CATALOG.map((f) => ({ ...f, platform: 'Excel' as const })),
      ...SHEETS_FORMULAS_CATALOG.map((f) => ({ ...f, platform: 'Sheets' as const })),
    ];

    const allShortcuts = [
      ...SHORTCUTS_CATALOG.map((s) => ({ ...s, platform: 'Excel' as const })),
      ...SHEETS_SHORTCUTS_CATALOG.map((s) => ({ ...s, platform: 'Sheets' as const })),
    ];

    return {
      lessons: allLessons
        .filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.summary.toLowerCase().includes(q) ||
            l.moduleTitle.toLowerCase().includes(q)
        )
        .slice(0, 6),
      formulas: allFormulas
        .filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.purpose.toLowerCase().includes(q) ||
            f.syntax.toLowerCase().includes(q)
        )
        .slice(0, 6),
      shortcuts: allShortcuts
        .filter(
          (s) =>
            s.action.toLowerCase().includes(q) ||
            s.win.toLowerCase().includes(q) ||
            s.mac.toLowerCase().includes(q)
        )
        .slice(0, 6),
    };
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 pb-20">
      {/* Clean 1-Row Elysia-style Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => switchPlatform('home')}
            className="flex shrink-0 items-center gap-2 text-left"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <FileSpreadsheet className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold tracking-tight text-slate-900">
              SheetMastery
            </span>
          </button>

          {/* Center Minimalist Nav Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {[
              { id: 'home' as KnowledgePlatform, label: 'หน้าแรก' },
              { id: 'excel' as KnowledgePlatform, label: 'Excel 365' },
              { id: 'sheets' as KnowledgePlatform, label: 'Google Sheets' },
              { id: 'roadmaps' as KnowledgePlatform, label: 'Roadmaps' },
              { id: 'compare' as KnowledgePlatform, label: 'Excel vs Sheets' },
            ].map((item) => {
              const active = platform === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchPlatform(item.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium transition ${
                    active
                      ? 'bg-emerald-50 font-semibold text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Search Trigger + Compact OS + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 text-xs text-slate-500 transition hover:border-emerald-300 hover:bg-white hover:text-slate-800"
              aria-label="Search documentation"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">ค้นหา...</span>
              <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-400 sm:inline">
                {os === 'mac' ? '⌘K' : 'Ctrl+K'}
              </kbd>
            </button>

            <OsToggle value={os} onChange={handleOsChange} compact />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'home' as KnowledgePlatform, label: 'หน้าแรก' },
                { id: 'excel' as KnowledgePlatform, label: 'Excel 365' },
                { id: 'sheets' as KnowledgePlatform, label: 'Google Sheets' },
                { id: 'roadmaps' as KnowledgePlatform, label: 'Work Roadmaps' },
                { id: 'compare' as KnowledgePlatform, label: 'Excel vs Sheets' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchPlatform(item.id)}
                  className={`rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                    platform === item.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Spotlight Search Modal (⌘K / Ctrl+K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-16 backdrop-blur-xs sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาบทเรียน สูตร หรือคีย์ลัด (เช่น XLOOKUP, QUERY, Freeze)..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-500 hover:bg-slate-50"
              >
                Esc
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-2">
              {!searchResults ? (
                <div className="px-3 py-6 text-center text-xs text-slate-500">
                  พิมพ์คำค้นหาเพื่อค้นข้ามทั้ง <strong className="text-slate-700">Excel 365</strong> และ{' '}
                  <strong className="text-slate-700">Google Sheets</strong>
                </div>
              ) : searchResults.lessons.length === 0 &&
                searchResults.formulas.length === 0 &&
                searchResults.shortcuts.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-slate-500">
                  ไม่พบผลลัพธ์สำหรับ "{query}"
                </div>
              ) : (
                <>
                  {searchResults.lessons.map((l) => (
                    <button
                      key={`${l.platform}-${l.sectionId}`}
                      type="button"
                      onClick={() => navigateToLesson(l.platform, l.moduleId, l.sectionId)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-emerald-50/70"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-bold">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] ${
                              l.platform === 'sheets'
                                ? 'bg-teal-100 text-teal-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {l.platform === 'sheets' ? 'Sheets' : 'Excel'}
                          </span>
                          <span className="text-slate-400">
                            {l.moduleNumber}. {l.moduleTitle}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                          {l.title}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  ))}

                  {searchResults.formulas.map((f, i) => (
                    <div
                      key={`modal-f-${f.platform}-${f.name}-${i}`}
                      className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{f.name}</span>
                        <span className="text-[10px] font-semibold text-emerald-700">
                          {f.platform}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-emerald-700">{f.syntax}</div>
                    </div>
                  ))}

                  {searchResults.shortcuts.map((s, i) => (
                    <div
                      key={`modal-s-${s.platform}-${i}`}
                      className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2 text-xs"
                    >
                      <span className="text-slate-800">
                        <strong className="mr-1.5 text-[10px] text-emerald-700">[{s.platform}]</strong>
                        {s.action}
                      </span>
                      <kbd className="shrink-0 rounded border border-slate-200 bg-white px-2 py-0.5 font-mono font-semibold text-slate-800">
                        {os === 'mac' ? s.mac : os === 'win' ? s.win : `${s.win} | ${s.mac}`}
                      </kbd>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl gap-8 px-4 pt-8 sm:px-6">
        {/* Left Sidebar with Expandable Sub-menus */}
        {platform !== 'home' && platform !== 'compare' && platform !== 'roadmaps' && (
        <aside className="hidden w-68 shrink-0 md:block">
          <nav className="sticky top-24 max-h-[calc(100vh-7rem)] space-y-6 overflow-y-auto pr-2">
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => selectView('overview')}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition ${
                  activeId === 'overview' && !query
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-200/50'
                }`}
              >
                <Compass className="h-4 w-4" />
                <span>หน้าหลัก ({isSheets ? 'Sheets' : 'Excel'})</span>
              </button>

              <button
                type="button"
                onClick={() => selectView('cheatsheet')}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition ${
                  activeId === 'cheatsheet' && !query
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-200/50'
                }`}
              >
                <FunctionSquare className="h-4 w-4" />
                <span>รวมสูตร &amp; คีย์ลัด</span>
              </button>

              {!isSheets ? (
                <button
                  type="button"
                  onClick={() => selectView('showcase')}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition ${
                    activeId === 'showcase' && !query
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-200/50'
                  }`}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>ตัวอย่าง .xlsx &amp; Charts</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => selectView('sheets-query-importrange', 0)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100/70 transition"
                >
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  <span>ทดลอง QUERY Lab</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => switchPlatform('compare')}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-left text-[12px] font-semibold text-slate-600 hover:bg-slate-200/50 transition"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>เทียบ Excel vs Sheets →</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {currentModules.length} Learning Modules
              </div>
              {currentModules.map((mod) => {
                const isActive = activeId === mod.id && !query;
                const isExpanded = expandedModules.includes(mod.id) || isActive;
                return (
                  <div key={mod.id} className="space-y-1">
                    <div
                      className={`flex items-center justify-between rounded-xl transition ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-900'
                          : 'text-slate-700 hover:bg-slate-200/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => selectView(mod.id, 0)}
                        className="flex flex-1 items-center gap-2 px-3 py-2 text-left text-[13px] font-semibold"
                      >
                        <span className="font-mono text-xs text-emerald-700">
                          {mod.number}
                        </span>
                        <span className="truncate">{mod.shortTitle}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleModuleExpand(mod.id)}
                        className="p-2 text-slate-400 hover:text-slate-700"
                        aria-label={`Toggle ${mod.shortTitle} sub-menu`}
                      >
                        {isExpanded ? (
                          <ChevronDown className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="ml-4 space-y-0.5 border-l-2 border-slate-200 pl-3">
                        {mod.sections.map((sec, idx) => {
                          const isCurrentSec = isActive && sectionIdx === idx;
                          return (
                            <button
                              key={sec.id}
                              type="button"
                              onClick={() => selectView(mod.id, idx)}
                              className={`flex w-full items-center justify-between gap-1.5 rounded-lg px-2 py-1.5 text-left text-xs leading-snug transition ${
                                isCurrentSec
                                  ? 'bg-emerald-50 font-semibold text-emerald-800'
                                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                              }`}
                            >
                              <span className="truncate">{sec.title}</span>
                              {sec.interactiveId && (
                                <span
                                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                                  title="มี Interactive Lab"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>
        </aside>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {/* Mobile Navigation Pills */}
          {platform !== 'home' && platform !== 'compare' && platform !== 'roadmaps' && (
          <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1 md:hidden">
            <button
              type="button"
              onClick={() => selectView('overview')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                activeId === 'overview'
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              หน้าหลัก
            </button>
            {currentModules.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => selectView(m.id, 0)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ${
                  activeId === m.id
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600'
                }`}
              >
                {m.number}. {m.shortTitle}
              </button>
            ))}
            <button
              type="button"
              onClick={() => selectView('cheatsheet')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ${
                activeId === 'cheatsheet'
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              สูตร &amp; คีย์ลัด
            </button>
            {!isSheets && (
              <button
                type="button"
                onClick={() => selectView('showcase')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ${
                  activeId === 'showcase'
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600'
                }`}
              >
                .xlsx Showcase
              </button>
            )}
          </div>
          )}

          {platform === 'home' ? (
            <LandingPage
              os={os}
              onSelectPlatform={switchPlatform}
              onOpenCheatsheet={(target) => {
                setPlatform(target);
                setActiveId('cheatsheet');
                setQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenShowcase={() => {
                setPlatform('excel');
                setActiveId('showcase');
                setQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : platform === 'roadmaps' ? (
            <div className="mx-auto max-w-4xl">
              <RoadmapsView onNavigateLesson={navigateToLesson} />
            </div>
          ) : platform === 'compare' ? (
            <div className="mx-auto max-w-4xl">
              <CompareView />
            </div>
          ) : activeId === 'cheatsheet' ? (
            <FormulasShortcutsPage key={platform} os={os} platform={isSheets ? 'sheets' : 'excel'} />
          ) : activeId === 'showcase' && !isSheets ? (
            <ShowcaseWorkbook />
          ) : activeModule === null ? (
            /* OVERVIEW WITH SUB-MENU BAR & PER-MODULE SUB-MENUS */
            <div className="max-w-4xl space-y-7">
              {/* Hero */}
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <GraduationCap className="h-4 w-4" />
                  <span>
                    {isSheets
                      ? 'Google Sheets Mastery · ครอบคลุม QUERY, ARRAYFORMULA, Apps Script & Gemini'
                      : 'Core to Advanced · ครอบคลุมตั้งแต่พื้นฐานถึง Power Query & AI'}
                  </span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {isSheets
                    ? `เรียน Google Sheets อย่างเป็นระบบ ${currentModules.length} ขั้นตอน`
                    : `เรียน Microsoft Excel 365 อย่างเป็นระบบ ${currentModules.length} ขั้นตอน`}
                </h1>
                <p className="text-[15px] leading-7 text-slate-600">
                  เลือกเริ่มเรียนตามลำดับ หรือกดเลือกหัวข้อย่อยจาก Sub-menu
                  ด้านล่างเพื่อกระโดดไปเรื่องที่ต้องการได้ทันที
                </p>
              </div>

              {/* Quick Start Bar (3 Clear Paths) */}
              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => switchPlatform('roadmaps')}
                  className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-left transition hover:border-emerald-400"
                >
                  <Map className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <div className="text-sm font-bold text-emerald-950">เริ่มตามโจทย์งาน</div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      Clean Data, ทำกราฟ, รวมไฟล์
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => selectView('cheatsheet')}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-emerald-400"
                >
                  <Keyboard className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <div className="text-sm font-bold text-slate-900">รวมสูตร &amp; คีย์ลัด</div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      เปิดดูสูตร/คีย์ลัดด่วนตอนทำงาน
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => switchPlatform('compare')}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-emerald-400"
                >
                  <ArrowLeftRight className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <div className="text-sm font-bold text-slate-900">Excel vs Sheets</div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      เทียบจุดต่าง &amp; แปลสูตรข้ามฝั่ง
                    </div>
                  </div>
                </button>
              </div>

              {/* Overview Main Sub-menu Bar */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
                {[
                  {
                    id: 'roadmap' as OverviewTab,
                    label: `บทเรียนทั้งหมด (${currentModules.length} Modules)`,
                    icon: Compass,
                  },
                  {
                    id: 'formats-errors' as OverviewTab,
                    label: 'Custom Format & Error',
                    icon: Paintbrush,
                  },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = overviewTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setOverviewTab(tab.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        active
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {overviewTab === 'roadmap' && (
                <div className="space-y-5">
                  {/* Compact 2-Column Module Grid (Low Cognitive Load) */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {currentModules.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => selectView(mod.id, 0)}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-2xs transition hover:border-emerald-400 hover:shadow-xs"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 font-mono text-sm font-bold text-emerald-700">
                              {mod.number}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                              {mod.badge}
                            </span>
                          </div>
                          <h2 className="mt-3 text-base font-bold text-slate-900 group-hover:text-emerald-800">
                            {mod.title}
                          </h2>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                            {mod.subtitle}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            {mod.sections.length} บท · ~{mod.estimatedMinutes} นาที
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <span>เปิดเรียน</span>
                            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Showcase .xlsx Banner or Sheets Lab Banner */}
                  {!isSheets ? (
                    <button
                      type="button"
                      onClick={() => selectView('showcase')}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-left transition hover:border-emerald-400"
                    >
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-900">
                          <Sparkles className="h-4 w-4 text-emerald-600" />
                          <span>ตัวอย่างไฟล์ .xlsx จริง + Native Charts</span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600">
                          ดูตัวอย่างไฟล์ Excel 3 ชีต (Freeze Panes, Table, $K$2,
                          SUMIFS, Data Validation, Column &amp; Line Chart)
                          พร้อมปุ่มดาวน์โหลดไปเปิดดูสูตรจริง
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 shrink-0 text-emerald-700" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => selectView('sheets-query-importrange', 0)}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-left transition hover:border-emerald-400"
                    >
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-900">
                          <Sparkles className="h-4 w-4 text-emerald-600" />
                          <span>ทดลอง Interactive QUERY &amp; ARRAYFORMULA Lab</span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600">
                          ลองปรับเงื่อนไข SQL ใน =QUERY() และทดสอบ =ARRAYFORMULA() + REGEXEXTRACT แบบเห็นผลลัพธ์ทันที
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 shrink-0 text-emerald-700" />
                    </button>
                  )}
                </div>
              )}

              {overviewTab === 'formats-errors' && (
                <div className="space-y-6">
                  {/* Custom Number Formats */}
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                      <span className="text-sm font-bold text-slate-900">
                        Custom Number Format Codes (Ctrl+1 / Cmd+1 &gt; Custom)
                      </span>
                      <button
                        type="button"
                        onClick={() => selectView(isSheets ? 'sheets-workspace' : 'basics-grid', isSheets ? 1 : 2)}
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        {isSheets ? 'ไปบท Smart Chips & Format →' : 'ลองเล่น Interactive Lab →'}
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/70 text-xs text-slate-500">
                            <th className="px-4 py-3 font-semibold">Format Code</th>
                            <th className="px-4 py-3 font-semibold">ค่าจริง</th>
                            <th className="px-4 py-3 font-semibold">แสดงผล</th>
                            <th className="px-4 py-3 font-semibold">การใช้งาน</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {CUSTOM_FORMATS_CATALOG.map((item, i) => (
                            <tr key={i} className="hover:bg-slate-50/60">
                              <td className="px-4 py-3">
                                <code className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-900">
                                  {item.code}
                                </code>
                              </td>
                              <td className="px-4 py-3 font-mono text-xs text-slate-600">
                                {item.sample}
                              </td>
                              <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                                {item.display}
                              </td>
                              <td className="px-4 py-3 text-xs text-slate-600">
                                {item.usage}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Common Errors */}
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-900">
                      ตารางแก้ Error ยอดฮิตใน {isSheets ? 'Google Sheets' : 'Excel'}
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/70 text-xs text-slate-500">
                            <th className="px-4 py-3 font-semibold">Error</th>
                            <th className="px-4 py-3 font-semibold">สาเหตุหลัก</th>
                            <th className="px-4 py-3 font-semibold">วิธีแก้เร็ว</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {currentErrors.map((err, i) => (
                            <tr key={i} className="hover:bg-slate-50/60">
                              <td className="px-4 py-3">
                                <code className="rounded bg-rose-50 px-2 py-0.5 font-mono text-xs font-bold text-rose-700">
                                  {err.code}
                                </code>
                              </td>
                              <td className="px-4 py-3 text-xs text-slate-700">
                                {err.cause}
                              </td>
                              <td className="px-4 py-3 text-xs text-slate-600">
                                {err.fix}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* LESSON VIEW */
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
                <div>
                  <button
                    type="button"
                    onClick={() => selectView('overview')}
                    className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-emerald-700"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span>กลับหน้าหลัก</span>
                  </button>
                  <div className="text-xs font-semibold text-emerald-700">
                    Module {activeModule.number} · {activeModule.badge}
                  </div>
                  <h1 className="mt-0.5 text-2xl font-bold text-slate-900">
                    {activeModule.title}
                  </h1>
                </div>
                <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700">
                  บทที่ {sectionIdx + 1} / {activeModule.sections.length}
                </span>
              </div>

              {/* Lesson Topic Switcher (All devices) */}
              <div className="flex flex-wrap items-center gap-1.5">
                {activeModule.sections.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      setSectionIdx(idx);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      sectionIdx === idx
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-800'
                    }`}
                  >
                    {sec.title}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs sm:p-8">
                {currentSection && (
                  <ModuleContentBlock
                    key={currentSection.id}
                    section={currentSection}
                    os={os}
                  />
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={sectionIdx === 0}
                  onClick={() => {
                    setSectionIdx((i) => Math.max(0, i - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>บทก่อนหน้า</span>
                </button>

                {sectionIdx < activeModule.sections.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSectionIdx((i) => i + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <span>บทถัดไป</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const curIdx = currentModules.findIndex(
                        (m) => m.id === activeModule.id
                      );
                      const nextMod = currentModules[curIdx + 1];
                      if (nextMod) selectView(nextMod.id, 0);
                      else if (!isSheets) selectView('showcase');
                      else switchPlatform('compare');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <span>
                      {currentModules.findIndex((m) => m.id === activeModule.id) <
                      currentModules.length - 1
                        ? 'ไป Module ถัดไป'
                        : !isSheets
                        ? 'ดูตัวอย่าง .xlsx จริง'
                        : 'เทียบ Excel vs Sheets'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
