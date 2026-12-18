# Project Memory — Excel 365 & Google Sheets Mastery

## Current State
- **Full Curriculum & Roadmaps** implemented as an interactive Vite + React + TypeScript + Tailwind CSS v4 web app (`~/Desktop/excel/`) and synced to Obsidian (`~/obsidian/knowledge/Excel/`).
- **Excel 365 (7 Modules)**: Phase 1 Core (Modules 01–05) + Phase 2 (Module 06 Power Query/`GROUPBY`/`LAMBDA`, Module 07 What-If/Power Pivot DAX/Financial/Automation & AI).
- **Google Sheets (6 Modules)**: Workspace & Smart Chips, Shortcuts (Win & Mac), Exclusive Formulas (`ARRAYFORMULA`, `REGEX*`, `SPARKLINE`, `SPLIT`, `GOOGLEFINANCE`), `QUERY` & `IMPORTRANGE`, Filter Views & Pivot, Connected Sheets & Apps Script/Gemini.
- **Excel vs Google Sheets + 4 Work Roadmaps**: Comparison & Formula/Shortcut Translator (`CompareView.tsx`), plus 4 Task-Based Roadmaps (`Data Cleaning`, `Data Visualization`, `Lookup & Consolidation`, `Modeling & Automation`) with `localStorage` checklist & deep-links (`RoadmapsView.tsx`).
- **9 Interactive Labs**: `FreezePanesLab`, `CustomFormatLab`, `ShortcutQuizLab`, `CellRefLab`, `XlookupSandbox`, `ConditionalFormatLab`, `PivotChartSim`, `SheetsQueryLab`, `SheetsArrayLab`.
- **Sample `.xlsx`**: `public/samples/excel-365-mastery-showcase.xlsx` (and copied to `~/obsidian/knowledge/Excel/Assets/`) with 3 sheets and 2 native Excel charts (`BarChart`, `LineChart`).
- **Obsidian Vault Sync**: 17 Markdown files in `~/obsidian/knowledge/Excel/` (`Excel-Home.md`, `Excel-Shortcuts-and-Formulas-Cheatsheet.md`, `Google-Sheets-Cheatsheet-and-Excel-Comparison.md`, `Spreadsheet-Work-Roadmaps.md`, 7 `How-To/`, 6 `Concepts/`), verified 0 errors via `vault-lint.py --strict-topics Excel`.

## Decisions
- Clean Docs Hub layout with Overview sub-menu bar, per-module clickable sub-menus, expandable sidebar menus, Thai-friendly typography (`15px / leading-7`), and inline `<kbd>`/formula/error highlighting.
- Progressive disclosure: Reference tables cap at 6 rows initially; Practice Labs are collapsible.
