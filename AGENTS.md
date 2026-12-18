# AGENTS.md — Excel 365 Mastery Knowledge Base

## Project Overview
Interactive Microsoft Excel (Microsoft 365 — Windows & Mac) & Google Sheets Core-to-Advanced Knowledge Base built with Vite, React, TypeScript, and Tailwind CSS v4.

## Architecture & Key Paths
- `src/data/excelKnowledge.ts` — Structured Excel 365 curriculum (7 Modules: Phase 1 Core + Phase 2 Power Query/Modeling/AI, Shortcuts Catalog, Formulas Catalog, Custom Formats & Errors).
- `src/data/sheetsKnowledge.ts` — Structured Google Sheets curriculum (6 Modules, Shortcuts, Formulas `QUERY`/`IMPORTRANGE`/`ARRAYFORMULA`/`REGEX*`, Errors, and Excel vs Sheets comparison data).
- `src/types/knowledge.ts` — TypeScript interfaces (`ExcelModule`, `KnowledgeSection`, `InteractiveWidgetId`, `OsPlatform`, `KnowledgePlatform`).
- `src/components/ModuleContentBlock.tsx` — 3-stage lesson renderer (`Core Concept` → `Interactive Lab / Quick Reference` → collapsible `Practice Lab`).
- `src/components/InteractiveLabs.tsx` — Interactive simulators (`FreezePanesLab`, `CustomFormatLab`, `ShortcutQuizLab`, `CellRefLab`, `XlookupSandbox`, `ConditionalFormatLab`, `PivotChartSim`, `SheetsQueryLab`, `SheetsArrayLab`).
- `src/components/CompareView.tsx` — Excel vs Google Sheets feature comparison & Formula/Shortcut translator.
- `src/components/ShowcaseWorkbook.tsx` — Interactive 3-sheet `.xlsx` preview + SVG Charts + download link.
- `public/samples/excel-365-mastery-showcase.xlsx` — Real `.xlsx` sample workbook with `tblSales`, Freeze Panes (`B2`), Data Validation, Conditional Formatting, `SUMIFS`/`COUNTIFS`/`AVERAGEIFS`/`IF`, and native Excel Bar & Line Charts.

## Conventions
- Keep each section focused on a single cohesive topic (do not bundle unrelated concepts).
- Always provide both Windows and Mac shortcuts/UI paths, filterable via `OsToggle`.
- Verify changes with `npm run lint` (`oxlint`) and `npm run build` (`tsc -b && vite build`).
