export type OsPlatform = 'win' | 'mac' | 'both';
export type KnowledgePlatform = 'home' | 'excel' | 'sheets' | 'compare' | 'roadmaps';

export interface ShortcutRow {
  action: string;
  win: string;
  mac: string;
  tip: string;
  category: string;
}

export interface FormulaItem {
  name: string;
  syntax: string;
  purpose: string;
  example: string;
  result: string;
  level: 'Essential' | 'Modern 365' | 'Advanced';
  category:
    | 'Math & Filter'
    | 'Logical'
    | 'Lookup'
    | 'Text & Date'
    | 'Dynamic 365'
    | 'Finance & Stats'
    | 'Google Exclusive';
}

export type InteractiveWidgetId =
  | 'freeze-panes'
  | 'custom-format-lab'
  | 'shortcut-quiz'
  | 'cell-ref'
  | 'xlookup-sandbox'
  | 'conditional-format-lab'
  | 'pivot-chart-sim'
  | 'sheets-query-lab'
  | 'sheets-array-lab';

export interface KnowledgeSection {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  formulaHighlight?: string;
  example?: {
    label?: string;
    input: string;
    formula: string;
    output: string;
  };
  interactiveId?: InteractiveWidgetId;
  practiceExercise?: {
    title: string;
    sampleHeaders: string[];
    sampleRows: string[][];
    steps: string[];
  };
  proTip?: string;
}

export interface ExcelModule {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  estimatedMinutes: number;
  keyFormulaOrRule: string;
  sections: KnowledgeSection[];
}

export interface RoadmapStep {
  id: string;
  title: string;
  goal: string;
  excelTip: string;
  sheetsTip: string;
  keyTools: string[];
  excelLink?: { moduleId: string; sectionId: string; label: string };
  sheetsLink?: { moduleId: string; sectionId: string; label: string };
}

export interface WorkRoadmap {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  estimatedTime: string;
  outcome: string;
  steps: RoadmapStep[];
}
