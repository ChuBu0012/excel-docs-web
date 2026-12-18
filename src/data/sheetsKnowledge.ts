import type { ExcelModule, FormulaItem, ShortcutRow } from '../types/knowledge';

export const SHEETS_SHORTCUTS_CATALOG: ShortcutRow[] = [
  // Navigation & Selection
  {
    category: 'Navigation & Selection',
    action: 'กระโดดไปขอบสุดของกลุ่มข้อมูล (Jump to Edge)',
    win: 'Ctrl + Arrow',
    mac: 'Cmd + Arrow',
    tip: 'เลื่อนข้ามตารางขนาดใหญ่ได้ทันทีในครั้งเดียว',
  },
  {
    category: 'Navigation & Selection',
    action: 'เลือกคลุมถึงขอบสุดของข้อมูล (Select to Edge)',
    win: 'Ctrl + Shift + Arrow',
    mac: 'Cmd + Shift + Arrow',
    tip: 'คลุมทั้งคอลัมน์หรือแถวที่มีข้อมูลต่อเนื่องโดยไม่ต้องลากเมาส์',
  },
  {
    category: 'Navigation & Selection',
    action: 'เลือกทั้งแถว / ทั้งคอลัมน์',
    win: 'Shift + Space / Ctrl + Space',
    mac: 'Shift + Space / Control + Space',
    tip: 'บน Mac ต้องใช้ Control + Space (ไม่ใช่ Cmd + Space ที่เป็น Spotlight)',
  },
  {
    category: 'Navigation & Selection',
    action: 'สลับชีตถัดไป / ก่อนหน้า (Switch Sheet)',
    win: 'Alt + Down / Alt + Up',
    mac: 'Option + Down / Option + Up',
    tip: 'ต่างจาก Excel ที่ใช้ Ctrl+PgDn — ใน Sheets ใช้ Alt/Option + ลูกศรขึ้น/ลง',
  },
  {
    category: 'Navigation & Selection',
    action: 'เปิดรายการคีย์ลัดทั้งหมด (Keyboard Shortcuts)',
    win: 'Ctrl + /',
    mac: 'Cmd + /',
    tip: 'เปิดหน้าต่างค้นหาคีย์ลัดในตัว Google Sheets ได้ทุกเมื่อ',
  },
  // Editing & Data Entry
  {
    category: 'Editing & Data Entry',
    action: 'วางเฉพาะค่า (Paste Values Only)',
    win: 'Ctrl + Shift + V',
    mac: 'Cmd + Shift + V',
    tip: 'กดง่ายกว่า Excel! วางเฉพาะค่าโดยไม่ติดสูตรและไม่ติดสี/กรอบ',
  },
  {
    category: 'Editing & Data Entry',
    action: 'ครอบสูตรด้วย ARRAYFORMULA อัตโนมัติ',
    win: 'Ctrl + Shift + Enter',
    mac: 'Cmd + Shift + Enter',
    tip: 'ขณะพิมพ์สูตรเสร็จ กดปุ่มนี้ 1 ครั้งเพื่อครอบ =ARRAYFORMULA(...) ทันที',
  },
  {
    category: 'Editing & Data Entry',
    action: 'เติมข้อมูลลงล่าง / ไปขวา (Fill Down / Right)',
    win: 'Ctrl + D / Ctrl + R',
    mac: 'Cmd + D / Cmd + R',
    tip: 'คลุมจากเซลล์ต้นฉบับลงมาถึงปลายทางแล้วกดเพื่อคัดลอกสูตรทันที',
  },
  {
    category: 'Editing & Data Entry',
    action: 'ขึ้นบรรทัดใหม่ในเซลล์ (New Line Inside Cell)',
    win: 'Alt + Enter (หรือ Ctrl + Enter)',
    mac: 'Control + Return (หรือ Cmd + Return)',
    tip: 'แบ่งบรรทัดในเซลล์เดียวกันโดยไม่หลุดออกจากเซลล์',
  },
  {
    category: 'Editing & Data Entry',
    action: 'ใส่วันที่ / เวลาปัจจุบันแบบคงที่',
    win: 'Ctrl + ; / Ctrl + Shift + ;',
    mac: 'Cmd + ; / Cmd + Shift + ;',
    tip: 'ได้ค่าคงที่ไม่เปลี่ยนตามวันเหมือน =TODAY()',
  },
  // Formatting
  {
    category: 'Formatting',
    action: 'ล้างการจัดรูปแบบทั้งหมด (Clear Formatting)',
    win: 'Ctrl + \\',
    mac: 'Cmd + \\',
    tip: 'ล้างสี ฟอนต์ กรอบ และรูปแบบตัวเลขกลับเป็นค่าเริ่มต้นทันทีโดยไม่ลบข้อมูล',
  },
  {
    category: 'Formatting',
    action: 'ขีดฆ่าข้อความ (Strikethrough)',
    win: 'Alt + Shift + 5',
    mac: 'Option + Shift + 5',
    tip: 'ใช้บ่อยกับตาราง To-do หรือรายการที่ยกเลิกแล้ว',
  },
  {
    category: 'Formatting',
    action: 'รูปแบบสกุลเงิน / เปอร์เซ็นต์ / ทศนิยม',
    win: 'Ctrl + Shift + 4 / 5 / 1',
    mac: 'Control + Shift + 4 / 5 / 1',
    tip: '4 = Currency, 5 = Percent, 1 = Decimal (คั่นหลักพันทศนิยม 2 ตำแหน่ง)',
  },
  // Formulas & Calculation
  {
    category: 'Formulas & Calculation',
    action: 'สลับล็อกเซลล์ $ (Toggle Absolute Reference)',
    win: 'F4',
    mac: 'Fn + F4',
    tip: 'วนลูป A1 → $A$1 → A$1 → $A1 ขณะแก้ไขสูตร',
  },
  {
    category: 'Formulas & Calculation',
    action: 'แสดงสูตรทั้งหมดในชีต (Show Formulas)',
    win: 'Ctrl + `',
    mac: 'Control + `',
    tip: 'ใช้ตรวจเช็กสูตรทั้งชีตว่ามีช่องไหนคีย์ตัวเลขทับสูตรหรือไม่',
  },
  // Tables, Filter & Workbook
  {
    category: 'Tables, Filter & Workbook',
    action: 'เปิด/ปิดตัวกรอง (Create / Remove Filter)',
    win: 'Ctrl + Alt + R',
    mac: 'Cmd + Option + R',
    tip: 'ต่างจาก Excel (Ctrl+Shift+L) — ใช้คู่กับ Filter Views ได้ดีมาก',
  },
  {
    category: 'Tables, Filter & Workbook',
    action: 'แทรก Comment / Link / Smart Chip',
    win: 'Ctrl + Alt + M / Ctrl + K',
    mac: 'Cmd + Option + M / Cmd + K',
    tip: 'ใช้ @ เพื่อแทรก Smart Chips (People, File, Date, Dropdown) ได้ทันที',
  },
];

export const SHEETS_ERRORS_CATALOG = [
  {
    code: '#ERROR!',
    cause: 'Formula Parse Error (เฉพาะ Google Sheets) — ไวยากรณ์สูตรผิด เช่น ลืมปิดวงเล็บ หรือพิมพ์ SQL ใน QUERY ผิด',
    fix: 'ตรวจเครื่องหมายคำพูด "..." และอัญประกาศเดี่ยว \'...\' ในสูตร QUERY',
  },
  {
    code: '#REF!',
    cause: 'อ้างอิงเซลล์ที่ถูกลบ, Circular Dependency หรือ IMPORTRANGE ยังไม่ได้กด Allow access',
    fix: 'เอาเมาส์ชี้ที่เซลล์เพื่อกดปุ่ม Allow access (กรณี IMPORTRANGE) หรือตรวจการอ้างอิงซ้ำ',
  },
  {
    code: '#N/A',
    cause: 'หาค่าไม่เจอใน XLOOKUP/VLOOKUP หรือ FILTER ไม่พบข้อมูลที่ตรงเงื่อนไข',
    fix: 'ครอบด้วย =IFNA(สูตร, "ไม่พบข้อมูล") หรือตรวจรูปแบบ Text vs Number',
  },
  {
    code: '#VALUE!',
    cause: 'ชนิดข้อมูลไม่ตรงกัน หรือขนาดช่วงใน QUERY / ARRAYFORMULA ไม่เท่ากัน',
    fix: 'ตรวจขนาดช่วงข้อมูล เช่น A2:A100 กับ B2:B100 ต้องมีจำนวนแถวเท่ากัน',
  },
  {
    code: '#DIV/0!',
    cause: 'หารด้วย 0 หรือหารด้วยเซลล์ว่าง',
    fix: 'ครอบด้วย =IFERROR(A2/B2, 0)',
  },
  {
    code: '#NAME?',
    cause: 'พิมพ์ชื่อฟังก์ชันผิด หรือลืมใส่ "..." ครอบข้อความ',
    fix: 'ตรวจตัวสะกดชื่อฟังก์ชัน (เช่น ARRAYFORMULA, REGEXEXTRACT)',
  },
  {
    code: 'Loading...',
    cause: 'สูตร IMPORTRANGE หรือ GOOGLEFINANCE กำลังดึงข้อมูลข้ามไฟล์/อินเทอร์เน็ต หรือไฟล์ต้นทางใหญ่เกินไป',
    fix: 'ลดช่วงที่ดึงให้พอดีใช้งาน (อย่าใช้ A:Z ทั้งชีตถ้าไม่จำเป็น)',
  },
];

export const SHEETS_FORMULAS_CATALOG: FormulaItem[] = [
  {
    name: 'QUERY',
    syntax: '=QUERY(data, "SELECT A, SUM(C) WHERE B=\'North\' GROUP BY A", 1)',
    purpose: 'เขียนคำสั่งคล้าย SQL ในชีตเดียว: กรอง, จัดกลุ่ม, หาผลรวม, เรียงลำดับ และตั้งชื่อหัวตาราง (LABEL)',
    example: '=QUERY(A1:D20, "SELECT B, SUM(D) GROUP BY B ORDER BY SUM(D) DESC", 1)',
    result: 'Dynamic SQL Summary Table',
    level: 'Advanced',
    category: 'Google Exclusive',
  },
  {
    name: 'IMPORTRANGE',
    syntax: '=IMPORTRANGE("spreadsheet_url_or_id", "Sheet1!A1:D100")',
    purpose: 'ดึงข้อมูลจากไฟล์ Google Sheets อื่นแบบ Real-time (ต้องกด Allow access ครั้งแรก)',
    example: '=IMPORTRANGE("https://docs.google.com/...", "Sales!A1:E50")',
    result: 'Synced Cross-File Table',
    level: 'Modern 365',
    category: 'Google Exclusive',
  },
  {
    name: 'ARRAYFORMULA',
    syntax: '=ARRAYFORMULA(IF(A2:A="", "", B2:B * C2:C))',
    purpose: 'เขียนสูตรเดียวที่หัวคอลัมน์แล้วให้คำนวณไหลลงทุกแถวอัตโนมัติ (รองรับแถวใหม่จาก Google Forms)',
    example: '=ARRAYFORMULA(IF(LEN(A2:A), B2:B*1.07, ""))',
    result: 'Auto-expanding column',
    level: 'Essential',
    category: 'Google Exclusive',
  },
  {
    name: 'SPARKLINE',
    syntax: '=SPARKLINE(B2:G2, {"charttype","column";"color","#059669"})',
    purpose: 'สร้างกราฟจิ๋ว (Line, Bar, Column, Winloss) ภายในเซลล์เดียวด้วยสูตร ปรับแต่งสีและแกนได้ละเอียด',
    example: '=SPARKLINE(C2, {"charttype","bar";"max",100;"color1","#059669"})',
    result: 'In-cell Progress Bar',
    level: 'Modern 365',
    category: 'Google Exclusive',
  },
  {
    name: 'REGEXMATCH / REGEXEXTRACT / REGEXREPLACE',
    syntax: '=REGEXEXTRACT(A2, "[A-Z]{2}-\\d{4}")',
    purpose: 'ใช้ Regular Expression ตรวจสอบ ดึงคำ หรือแทนที่ข้อความที่มีแพทเทิร์นซับซ้อน (เช่น เบอร์โทร, อีเมล, รหัส SKU)',
    example: '=REGEXREPLACE("Tel: 081-234-5678", "[^0-9]", "")',
    result: '0812345678',
    level: 'Advanced',
    category: 'Google Exclusive',
  },
  {
    name: 'GOOGLEFINANCE & GOOGLETRANSLATE',
    syntax: '=GOOGLEFINANCE("NASDAQ:GOOG", "price")  |  =GOOGLETRANSLATE(A2, "en", "th")',
    purpose: 'ดึงราคาหุ้น/อัตราแลกเปลี่ยน Real-time และแปลภาษาอัตโนมัติในเซลล์โดยไม่ต้องต่อ API เอง',
    example: '=GOOGLEFINANCE("CURRENCY:USDTHB")',
    result: '34.50 (Live Rate)',
    level: 'Modern 365',
    category: 'Google Exclusive',
  },
  {
    name: 'SPLIT & JOIN',
    syntax: '=SPLIT(A2, ",")  |  =JOIN(" | ", A2:C2)',
    purpose: 'แยกข้อความด้วยตัวคั่นออกเป็นหลายคอลัมน์ (SPLIT) หรือรวมช่วงข้อมูลเป็นข้อความเดียว (JOIN)',
    example: '=SPLIT("North,Laptop,45000", ",")',
    result: '3 columns (North | Laptop | 45000)',
    level: 'Essential',
    category: 'Text & Date',
  },
  {
    name: 'FILTER & SORTN',
    syntax: '=SORTN(FILTER(A2:C50, B2:B50="North", C2:C50>10000), 5, 0, 3, FALSE)',
    purpose: 'FILTER ใน Sheets ใช้จุลภาคคั่นเงื่อนไข AND ได้เลย, ส่วน SORTN ใช้ดึง Top N แถวพร้อมจัดการค่าซ้ำ (Ties)',
    example: '=SORTN(A2:C20, 3, 0, 3, FALSE)',
    result: 'Top 3 rows',
    level: 'Modern 365',
    category: 'Dynamic 365',
  },
  {
    name: 'XLOOKUP & INDEX/MATCH',
    syntax: '=XLOOKUP(E2, B2:B10, A2:A10, "ไม่พบ")',
    purpose: 'Google Sheets รองรับ XLOOKUP เต็มรูปแบบแล้ว ค้นหาได้ทั้งซ้าย-ขวาและใส่ค่าสำรองเมื่อไม่พบได้ทันที',
    example: '=XLOOKUP("E002", B2:B4, A2:A4, "Not found")',
    result: 'Suda',
    level: 'Essential',
    category: 'Lookup',
  },
  {
    name: 'SUMIFS / COUNTIFS / IFERROR',
    syntax: '=SUMIFS(C2:C50, A2:A50, "North", B2:B50, "Paid")',
    purpose: 'รวมผลและนับจำนวนแบบหลายเงื่อนไข (ใช้งานเหมือน Excel ทุกประการ)',
    example: '=IFERROR(B2/C2, 0)',
    result: '0',
    level: 'Essential',
    category: 'Math & Filter',
  },
  {
    name: 'UNIQUE / VSTACK / HSTACK / FLATTEN',
    syntax: '=UNIQUE(FLATTEN(A2:C10))  |  ={Sheet1!A2:C10; Sheet2!A2:C10}',
    purpose: 'ดึงค่าไม่ซ้ำ รวมหลายตารางด้วย Curly Braces { ; } หรือ VSTACK และยุบหลายคอลัมน์เป็นคอลัมน์เดียวด้วย FLATTEN',
    example: '=UNIQUE(A2:A50)',
    result: 'Unique list',
    level: 'Modern 365',
    category: 'Dynamic 365',
  },
  {
    name: 'LET & LAMBDA / MAP',
    syntax: '=LET(net, B2*C2, IF(net>50000, net*0.95, net))',
    purpose: 'ตั้งชื่อตัวแปรในสูตร (LET) และสร้างฟังก์ชันใช้ซ้ำ (Named Functions / LAMBDA) บนคลาวด์',
    example: '=MAP(B2:B5, LAMBDA(x, x*1.07))',
    result: 'Mapped array',
    level: 'Advanced',
    category: 'Dynamic 365',
  },
];

export const SHEETS_MODULES: ExcelModule[] = [
  {
    id: 'sheets-workspace',
    number: '01',
    title: 'Workspace, Tables, Smart Chips & Sharing',
    shortTitle: 'Workspace & Tables',
    subtitle: 'โครงสร้าง Grid 10 ล้านเซลล์, Format as Table, Smart Chips (@), Named Ranges และสิทธิ์การแชร์ทีม',
    badge: 'Foundation',
    estimatedMinutes: 15,
    keyFormulaOrRule: 'Google Sheets Limit: สูงสุด 10,000,000 เซลล์ต่อไฟล์ (รวมทุกชีต) — ยิ่งช่วงสูตรสะอาด ไฟล์ยิ่งเร็ว',
    sections: [
      {
        id: 'sheets-grid-tables',
        title: '1. Grid Limits, Format as Table & Freeze Panes',
        summary:
          'ทำความเข้าใจขีดจำกัดของ Google Sheets (10 ล้านเซลล์), ฟีเจอร์ Format as Table (Tables) และวิธีตรึงหัวตาราง',
        keyPoints: [
          'ขีดจำกัดไฟล์: Google Sheets รองรับสูงสุด 10 ล้านเซลล์ต่อ Spreadsheet (ไม่จำกัดเฉพาะ 1 ชีต แต่รวมทุกชีตในไฟล์)',
          'Format as Table (Format > Convert to table): แปลงช่วงข้อมูลเป็น Table อัจฉริยะ มีคอลัมน์ Type (Date, Dropdown, Checkbox) และ Group by view ในตัว',
          'Freeze Panes (View > Freeze): ลากเส้นเทาหนาตรงมุมซ้ายบนของหัวตารางลงมา/ไปขวาเพื่อตรึงแถวหรือคอลัมน์ได้ทันทีโดยไม่ต้องจำตำแหน่งเซลล์',
          'Import .csv ภาษาไทย: File > Import > Upload สามารถเลือก Detect automatically และอ่าน UTF-8 ภาษาไทยได้ถูกต้องทันที',
        ],
        table: {
          headers: ['องค์ประกอบ', 'รายละเอียดใน Google Sheets', 'หมายเหตุ'],
          rows: [
            ['Max Cells', '10,000,000 cells ต่อไฟล์', 'นับรวมทุก Tab ใน Spreadsheet เดียวกัน'],
            ['Table Reference', '=SUM(Sales[Amount])', 'รองรับ Structured Reference เมื่อแปลงเป็น Table'],
            ['Named Ranges', 'Data > Named ranges', 'ตั้งชื่อช่วงข้อมูลเพื่อใช้ในสูตรและ IMPORTRANGE'],
            ['Version History', 'File > Version history (Ctrl+Alt+Shift+H)', 'ย้อนดูประวัติและกู้คืนรายคนแบบละเอียด'],
          ],
        },
      },
      {
        id: 'sheets-smart-chips',
        title: '2. Smart Chips (@) & Collaboration Controls',
        summary:
          'เปลี่ยนเซลล์ธรรมดาให้เป็น Interactive Chips (@คน, @ไฟล์, @วันที่, Dropdown) พร้อมควบคุมสิทธิ์การแก้ไขระดับเซลล์',
        formulaHighlight: 'พิมพ์ @ ในเซลล์ เพื่อแทรก People Chip, File Chip, Date Chip, Dropdown หรือ Place Chip',
        keyPoints: [
          'Smart Chips (@): พิมพ์ @ แล้วเลือกชื่อเพื่อนร่วมทีม (ดึงอีเมล/โปรไฟล์อัตโนมัติ), ไฟล์ Google Drive, หรือวันที่ (คลิกเลือกปฏิทินได้)',
          'Checkboxes (Insert > Checkbox): แปลงช่องติ๊กถูกเป็นค่า TRUE / FALSE ใช้ผูกกับสูตร =IF(A2, "Done", "Pending") หรือ =COUNTIF(A2:A20, TRUE)',
          'Protect Sheets & Ranges (Data > Protect sheets and ranges): ล็อกเฉพาะคอลัมน์สูตรไม่ให้คนอื่นแก้ หรือตั้งสิทธิ์ให้แก้ได้เฉพาะบางคนในทีม',
          'Custom Number Format (Format > Number > Custom number format): รองรับ Code แบบเดียวกับ Excel เช่น #,##0 "บาท" และ #,##0;[Red](#,##0);"-"',
        ],
        practiceExercise: {
          title: 'สร้างตารางงานทีมด้วย Checkbox + Smart Chip + Protect Range',
          sampleHeaders: ['Task', 'Owner (@)', 'Due Date (@)', 'Done (Checkbox)', 'Status Formula'],
          sampleRows: [
            ['สรุปยอด Q1', '@somchai', '@2026-03-31', 'TRUE', '=IF(D2,"เสร็จแล้ว","ค้าง")'],
            ['ตรวจสต็อก', '@suda', '@2026-04-05', 'FALSE', '=IF(D3,"เสร็จแล้ว","ค้าง")'],
          ],
          steps: [
            'คลุมคอลัมน์ D > Insert > Checkbox',
            'ที่ช่อง E2 พิมพ์ =IF(D2, "เสร็จแล้ว", "ค้าง")',
            'คลุมคอลัมน์ E > Data > Protect sheets and ranges > Set permissions > เลือก Only you เพื่อกันทีมเผลอลบสูตร',
          ],
        },
      },
    ],
  },
  {
    id: 'sheets-shortcuts',
    number: '02',
    title: 'Essential Google Sheets Shortcuts',
    shortTitle: 'Shortcuts',
    subtitle: 'คีย์ลัด Google Sheets ที่ใช้จริงทุกวัน (Win & Mac) พร้อมจุดที่กดต่างจาก Excel',
    badge: 'Speed',
    estimatedMinutes: 10,
    keyFormulaOrRule: 'จุดต่างสำคัญ: Paste Values ใช้ Ctrl+Shift+V (Win) / Cmd+Shift+V (Mac) และ ARRAYFORMULA ใช้ Ctrl/Cmd+Shift+Enter',
    sections: [
      {
        id: 'sheets-shortcuts-nav',
        title: '1. Navigation, Paste Values & Array Shortcuts',
        summary: 'คีย์ลัดนำทาง, วางเฉพาะค่า (Ctrl+Shift+V) และคีย์ลัดครอบสูตร ARRAYFORMULA ทันที',
        keyPoints: [
          'Paste Values Only: Ctrl+Shift+V (Win) / Cmd+Shift+V (Mac) — กดง่ายกว่า Excel มาก',
          'ARRAYFORMULA Shortcut: พิมพ์สูตรเสร็จแล้วกด Ctrl+Shift+Enter (Win) / Cmd+Shift+Enter (Mac) เพื่อครอบ =ARRAYFORMULA(...) อัตโนมัติ',
          'Clear Formatting: Ctrl+\\ (Win) / Cmd+\\ (Mac) ล้างสีและเส้นขอบทั้งหมดใน 1 กด',
          'Show All Shortcuts: Ctrl+/ (Win) / Cmd+/ (Mac)',
        ],
        table: {
          headers: ['Action', 'Windows', 'Mac', 'Quick Tip'],
          rows: SHEETS_SHORTCUTS_CATALOG.map((s) => [s.action, s.win, s.mac, s.tip]),
        },
      },
    ],
  },
  {
    id: 'sheets-formulas',
    number: '03',
    title: 'Exclusive Formulas (ARRAYFORMULA, REGEX, SPARKLINE)',
    shortTitle: 'Exclusive Formulas',
    subtitle: 'สูตรที่ทำให้ Google Sheets โดดเด่นกว่า Excel: ARRAYFORMULA, SPLIT, REGEX*, SPARKLINE และ GOOGLEFINANCE',
    badge: 'Sheets Power',
    estimatedMinutes: 20,
    keyFormulaOrRule: '=ARRAYFORMULA(IF(A2:A="", "", B2:B * C2:C)) — เขียนสูตรเดียวที่แถว 2 แล้วทำงานทั้งคอลัมน์ตลอดไป',
    sections: [
      {
        id: 'sheets-arrayformula',
        title: '1. ARRAYFORMULA, SPLIT & REGEX (ทำงานทั้งคอลัมน์อัตโนมัติ)',
        summary:
          'หัวใจของ Google Sheets เมื่อรับข้อมูลจาก Google Forms หรือทีมหลายคน — ไม่ต้องคอยลากสูตรลงมาใหม่เมื่อมีแถวเพิ่ม',
        formulaHighlight: '=ARRAYFORMULA(IF(A2:A="", "", B2:B*C2:C))  |  =REGEXEXTRACT(A2, "\\d{4}")',
        interactiveId: 'sheets-array-lab',
        keyPoints: [
          'ARRAYFORMULA + IF(A2:A="", "", ...): ใส่เงื่อนไขเช็กช่องว่างเสมอ เพื่อไม่ให้แถวว่างด้านล่างแสดงเลข 0 หรือ Error',
          'ข้อควรระวังของ ARRAYFORMULA: ฟังก์ชัน SUM, AND, OR ใช้ตรงๆ ใน ARRAYFORMULA ไม่ได้ (จะรวมทั้งคอลัมน์เป็นค่าเดียว) — ให้ใช้ + หรือ * แทน เช่น (A2:A="North")*(B2:B>1000)',
          'SPLIT(text, delimiter): แยกข้อความด้วยตัวคั่นออกเป็นคอลัมน์ (ทำงานร่วมกับ ARRAYFORMULA ได้ดีมาก)',
          'REGEXMATCH / REGEXEXTRACT / REGEXREPLACE: ใช้ Regular Expression ตรวจ/ดึง/ล้างข้อมูลข้อความซับซ้อน เช่น ดึงเลขใบกำกับภาษีหรือล้างอักขระที่ไม่ใช่ตัวเลข',
        ],
        practiceExercise: {
          title: 'สูตรเดียวคำนวณทั้งคอลัมน์ + ดึงรหัส SKU ด้วย REGEX',
          sampleHeaders: ['A (SKU Note)', 'B (Qty)', 'C (Price)', 'D (Total Auto)', 'E (Code Extract)'],
          sampleRows: [
            ['Item: TH-2026', '2', '5,000', '=ARRAYFORMULA(IF(A2:A="","",B2:B*C2:C))', '=REGEXEXTRACT(A2,"[A-Z]{2}-\\d{4}")'],
            ['Item: JP-1042', '3', '3,000', '(ไหลลงอัตโนมัติ)', 'JP-1042'],
          ],
          steps: [
            'ที่ D2 พิมพ์ =IF(A2:A="","",B2:B*C2:C) แล้วกด Ctrl+Shift+Enter (Win) / Cmd+Shift+Enter (Mac) เพื่อครอบ ARRAYFORMULA',
            'ที่ E2 พิมพ์ =REGEXEXTRACT(A2, "[A-Z]{2}-\\d{4}") เพื่อดึงรหัส TH-2026 ออกมาจากข้อความยาว',
          ],
        },
      },
      {
        id: 'sheets-sparkline-live',
        title: '2. SPARKLINE, FILTER/SORTN & GOOGLEFINANCE',
        summary:
          'สร้าง Progress Bar / กราฟจิ๋วในเซลล์ด้วยสูตร SPARKLINE, จัดอันดับ Top N ด้วย SORTN และดึงข้อมูลหุ้น/ค่าเงินสด',
        formulaHighlight: '=SPARKLINE(B2, {"charttype","bar";"max",100;"color1","#059669"})  |  =SORTN(A2:C50, 5, 0, 3, FALSE)',
        keyPoints: [
          'SPARKLINE(data, {options}): รองรับ 4 แบบคือ line, bar (Progress bar), column และ winloss',
          'FILTER ใน Sheets vs Excel: ใน Sheets ใช้จุลภาคคั่นเงื่อนไข AND ได้เลย เช่น =FILTER(A2:C20, B2:B20="North", C2:C20>10000)',
          'SORTN(range, n, display_ties_mode, sort_col, is_asc): ดึง Top N แถวที่ต้องการได้ทันที (เช่น Top 5 สินค้าขายดี)',
          'GOOGLEFINANCE & GOOGLETRANSLATE: ดึงอัตราแลกเปลี่ยน (=GOOGLEFINANCE("CURRENCY:USDTHB")) หรือแปลคำศัพท์ในตารางได้ทันที',
        ],
        table: {
          headers: ['Function', 'Syntax', 'ผลลัพธ์'],
          rows: [
            ['SPARKLINE (Bar)', '=SPARKLINE(75, {"charttype","bar";"max",100})', 'แท่ง Progress Bar 75%'],
            ['SPARKLINE (Column)', '=SPARKLINE(B2:E2, {"charttype","column"})', 'กราฟแท่งจิ๋ว 4 เดือนใน 1 เซลล์'],
            ['SORTN', '=SORTN(A2:C20, 3, 0, 3, FALSE)', 'Top 3 แถวเรียงจากมากไปน้อย'],
            ['GOOGLEFINANCE', '=GOOGLEFINANCE("CURRENCY:USDTHB")', 'อัตราแลกเปลี่ยน USD → THB ล่าสุด'],
            ['GOOGLETRANSLATE', '=GOOGLETRANSLATE(A2, "en", "th")', 'แปลข้อความจากอังกฤษเป็นไทย'],
          ],
        },
      },
      {
        id: 'sheets-errors',
        title: '3. Common Google Sheets Errors (#ERROR!, #REF!, Loading...)',
        summary: 'เข้าใจความหมาย Error เฉพาะตัวของ Google Sheets และวิธีแก้ไขให้ตารางไม่สะดุด',
        keyPoints: [
          '#ERROR! (Formula parse error): เป็น Error เฉพาะ Google Sheets เกิดจาก Syntax ผิด หรือใส่เครื่องหมายคำพูดใน QUERY ผิด',
          '#REF! จาก IMPORTRANGE: ต้องเอาเมาส์ไปวางบนเซลล์ที่มี #REF! เพื่อกดปุ่มสีฟ้า Allow access ครั้งแรก',
          'Loading... ค้าง: ลดช่วงข้อมูลใน IMPORTRANGE จากทั้งชีต (A:Z) ให้เหลือเฉพาะคอลัมน์ที่ใช้จริง (เช่น A1:F1000)',
        ],
        table: {
          headers: ['Error', 'สาเหตุหลัก', 'วิธีแก้ไข'],
          rows: SHEETS_ERRORS_CATALOG.map((e) => [e.code, e.cause, e.fix]),
        },
      },
    ],
  },
  {
    id: 'sheets-query-importrange',
    number: '04',
    title: 'QUERY & IMPORTRANGE Powerhouse',
    shortTitle: 'QUERY & Import',
    subtitle: 'เขียนคำสั่ง SQL-like QUERY สรุปข้อมูลหลายมิติ และซิงค์ข้อมูลข้ามไฟล์ Google Sheets ด้วย IMPORTRANGE',
    badge: 'Killer Feature',
    estimatedMinutes: 25,
    keyFormulaOrRule: '=QUERY(IMPORTRANGE("url", "Sales!A1:D100"), "SELECT Col2, SUM(Col4) WHERE Col3=\'Paid\' GROUP BY Col2", 1)',
    sections: [
      {
        id: 'sheets-query-sql',
        title: '1. QUERY Function (SQL in Google Sheets)',
        summary:
          'ฟังก์ชันที่ทรงพลังที่สุดใน Google Sheets — กรอง จัดกลุ่ม หาผลรวม Pivot และเรียงลำดับข้อมูลได้ในสูตรเดียวด้วยภาษาคล้าย SQL',
        formulaHighlight: '=QUERY(A1:D50, "SELECT B, SUM(D) WHERE C = \'Paid\' GROUP BY B ORDER BY SUM(D) DESC LABEL SUM(D) \'Total\'", 1)',
        interactiveId: 'sheets-query-lab',
        keyPoints: [
          'ลำดับ Clause ห้ามสลับ: SELECT → WHERE → GROUP BY → PIVOT → ORDER BY → LIMIT → LABEL',
          'ตัวอักษรใน WHERE ต้องครอบด้วย Single Quote (\'...\') เช่น WHERE C = \'North\' (และชื่อคอลัมน์ A, B, C ต้องเป็นตัวพิมพ์ใหญ่)',
          'วันที่ใน WHERE ต้องเขียนรูปแบบพิเศษ: WHERE A >= date \'2026-01-01\'',
          'ตัวเลขตัวสุดท้าย (headers): ใส่ 1 ถ้าแถวแรกเป็นหัวตาราง (หรือ -1 ให้เดาอัตโนมัติ)',
        ],
        practiceExercise: {
          title: 'สร้างตารางสรุปยอดขายตาม Region ด้วย QUERY',
          sampleHeaders: ['A (OrderID)', 'B (Region)', 'C (Status)', 'D (Sales)'],
          sampleRows: [
            ['ORD-01', 'North', 'Paid', '45,000'],
            ['ORD-02', 'South', 'Pending', '12,000'],
            ['ORD-03', 'North', 'Paid', '60,000'],
          ],
          steps: [
            'ที่ช่องว่าง พิมพ์ =QUERY(A1:D4, "SELECT B, SUM(D) WHERE C = \'Paid\' GROUP BY B ORDER BY SUM(D) DESC", 1)',
            'ผลลัพธ์จะสรุปเฉพาะรายการที่ Paid แยกตาม Region และเรียงจากมากไปน้อยให้อัตโนมัติ',
          ],
        },
      },
      {
        id: 'sheets-importrange-combo',
        title: '2. IMPORTRANGE & QUERY Cross-File Combo (Col1, Col2)',
        summary:
          'ดึงข้อมูลข้ามไฟล์ Google Sheets แบบ Real-time และรวมหลายไฟล์เข้าด้วยกันโดยใช้ Col1, Col2 แทน A, B',
        formulaHighlight: '=QUERY({IMPORTRANGE(URL1,"A2:D"); IMPORTRANGE(URL2,"A2:D")}, "SELECT Col1, SUM(Col4) WHERE Col1 IS NOT NULL GROUP BY Col1", 0)',
        keyPoints: [
          'ใช้ Spreadsheet ID แทน URL เต็มได้ (สั้นและสะอาดกว่า): เช่น "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"',
          'กฎ Col1, Col2: เมื่อนำ IMPORTRANGE หรือ {Array} มาครอบด้วย QUERY ต้องอ้างอิงคอลัมน์เป็น Col1, Col2, Col3... แทน A, B, C (ตัว C ใหญ่เท่านั้น!)',
          'รวมหลายชีต/หลายไฟล์ด้วย { ; }: เครื่องหมายอัฒภาค (;) ต่อแนวตั้ง (เหมือน VSTACK), จุลภาค (,) ต่อแนวนอน (เหมือน HSTACK)',
          'ข้อควรระวัง: อย่าใช้ IMPORTRANGE ซ้ำกันหลายสิบสูตรในไฟล์เดียว ให้ดึงมาพักไว้ในชีต Raw_Import 1 ครั้ง แล้วค่อยอ้างอิงต่อ',
        ],
      },
    ],
  },
  {
    id: 'sheets-views-pivot',
    number: '05',
    title: 'Filter Views, Validation & Pivot Tables',
    shortTitle: 'Views & Pivot',
    subtitle: 'กรองข้อมูลส่วนตัวโดยไม่กวนเพื่อนร่วมทีมด้วย Filter Views, Dropdown Chips และ Pivot Tables + Slicers',
    badge: 'Team Workflow',
    estimatedMinutes: 15,
    keyFormulaOrRule: 'Filter View Rule: ทำงานไฟล์เดียวกันหลายคน ห้ามกด Filter ปกติทับกัน — ให้ใช้ Data > Filter views เสมอ',
    sections: [
      {
        id: 'sheets-filter-views',
        title: '1. Filter Views (กรองแบบไม่กระทบคนอื่น)',
        summary:
          'ฟีเจอร์เด่นสำหรับการทำงานร่วมกันแบบ Real-time ที่ให้แต่ละคนสร้างมุมมอง Filter ส่วนตัวได้โดยไม่เปลี่ยนหน้าจอของเพื่อนร่วมทีม',
        keyPoints: [
          'Filter ปกติ vs Filter View: Filter ปกติจะเปลี่ยนหน้าจอของทุกคนที่เปิดไฟล์อยู่ ส่วน Filter View (แถบขอบดำ-เทา) เห็นเฉพาะตัวเรา',
          'บันทึกและแชร์ลิงก์ View: ตั้งชื่อ Filter View (เช่น "เฉพาะภาคเหนือ - ค้างจ่าย") แล้วก๊อป URL ส่งให้หัวหน้าเปิดดูมุมมองนั้นได้ทันที',
          'Group by view (ใน Tables): จัดกลุ่มแถวตามคอลัมน์ Dropdown หรือ Region ได้คล้าย Kanban/List View',
        ],
      },
      {
        id: 'sheets-validation-pivot',
        title: '2. Dropdown Chips, Pivot Tables & Slicers',
        summary: 'สร้าง Dropdown แบบเม็ดสี (Chips), สรุปข้อมูลด้วย Pivot Table และเพิ่ม Slicer บน Google Sheets',
        keyPoints: [
          'Dropdown Chips (Insert > Dropdown): ตั้งค่าตัวเลือกพร้อมสีสันสวยงามได้ทันที (รองรับ Dropdown from a range สำหรับ Dynamic List)',
          'Pivot Table (Insert > Pivot table): มี 4 ช่องหลักเหมือน Excel (Rows, Columns, Values, Filters) และมี Calculated Field สำหรับเขียนสูตรเอง',
          'Slicer (Data > Add a slicer): ปุ่มกรองลอยตัวที่คุมทั้งตารางปกติ, Pivot Table และ Charts ในหน้าเดียวกันได้',
        ],
      },
    ],
  },
  {
    id: 'sheets-automation-ai',
    number: '06',
    title: 'Connected Sheets, Apps Script & Gemini AI',
    shortTitle: 'Apps Script & AI',
    subtitle: 'เชื่อมต่อข้อมูลระดับล้านแถวด้วย Connected Sheets, เขียน Automation ด้วย Google Apps Script และใช้ Gemini AI',
    badge: 'Automation & AI',
    estimatedMinutes: 20,
    keyFormulaOrRule: 'Apps Script Trigger: ตั้งเวลาทำงานอัตโนมัติ (Time-driven) หรือทำงานทันทีเมื่อมีคนส่ง Google Form (On form submit)',
    sections: [
      {
        id: 'sheets-apps-script',
        title: '1. Macros & Google Apps Script (JavaScript Automation)',
        summary:
          'ทำงานอัตโนมัติบนคลาวด์ด้วย JavaScript (Extensions > Apps Script) เช่น ส่งอีเมลแจ้งเตือน, สร้าง PDF หรือรันตามเวลาที่กำหนด',
        keyPoints: [
          'Macro Recorder (Extensions > Macros > Record macro): บันทึกขั้นตอนการจัดรูปแบบหรือคัดลอกข้อมูล แล้วแปลงเป็นโค้ด Apps Script ให้อัตโนมัติ',
          'Custom Functions: เขียนฟังก์ชัน JavaScript ของตัวเองใน Apps Script แล้วเรียกใช้ในเซลล์เหมือนสูตรปกติ (เช่น =THAI_BAHT_TEXT(A2))',
          'Triggers (นาฬิกาปลุกอัตโนมัติ): ตั้งให้สคริปต์รันทุกเช้า 8 โมง หรือรันทันทีที่มีคนส่ง Google Forms โดยไม่ต้องเปิดคอมพิวเตอร์ทิ้งไว้',
          'เชื่อมต่อภายนอก: ส่งแจ้งเตือนเข้า Slack, LINE Messaging API, Gmail หรือ Google Calendar ได้ในไม่กี่บรรทัด',
        ],
        practiceExercise: {
          title: 'ตัวอย่าง Apps Script อ่านค่าและส่งสรุปอัตโนมัติ',
          sampleHeaders: ['ขั้นตอน', 'โค้ดตัวอย่างใน Extensions > Apps Script'],
          sampleRows: [
            ['1. เข้าถึงชีตปัจจุบัน', 'const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sales");'],
            ['2. อ่านข้อมูลช่วง A2:C10', 'const rows = sheet.getRange("A2:C10").getValues();'],
          ],
          steps: [
            'เปิด Extensions > Apps Script ในไฟล์ Google Sheets',
            'วางโค้ดฟังก์ชันด้านบนแล้วกด Run (ครั้งแรกต้องกด Review permissions เพื่ออนุญาตสิทธิ์)',
            'คลิกไอคอน Triggers (รูปนาฬิกา) ด้านซ้ายเพื่อตั้งเวลาให้รันอัตโนมัติทุกวัน',
          ],
        },
      },
      {
        id: 'sheets-connected-gemini',
        title: '2. Connected Sheets (BigQuery) & Gemini in Sheets',
        summary:
          'วิเคราะห์ BigQuery ระดับพันล้านแถวผ่านหน้าตา Google Sheets และใช้ Gemini AI ช่วยสร้างตาราง สูตร และสรุป Insight',
        keyPoints: [
          'Connected Sheets (Data > Data connectors > Connect to BigQuery): ดึงข้อมูล BigQuery มาทำ PivotTable, Charts และ Formulas ได้โดยไม่ติดขีดจำกัด 10 ล้านเซลล์',
          'Gemini Side Panel (Ask Gemini): สั่งให้สร้างตาราง Project Tracker, เขียนสูตรซับซ้อน (เช่น QUERY / REGEX), หรือสรุปแนวโน้มจากตารางได้ทันที',
          'AppSheet (Extensions > AppSheet): แปลงตาราง Google Sheets ให้กลายเป็น Mobile/Web App สำหรับบันทึกข้อมูลหน้างานได้โดยไม่ต้องเขียนโค้ด',
        ],
      },
    ],
  },
];

export interface ComparisonRow {
  topic: string;
  excel: string;
  sheets: string;
  winner: 'Excel' | 'Sheets' | 'Both';
}

export const EXCEL_VS_SHEETS_FEATURES: ComparisonRow[] = [
  {
    topic: 'ขนาดไฟล์และความเร็ว (Capacity)',
    excel: '1,048,576 แถว x 16,384 คอลัมน์ต่อชีต (~1.7 หมื่นล้านเซลล์/ชีต) ทำงานเร็วกับข้อมูลแสน-ล้านแถว',
    sheets: 'สูงสุด 10 ล้านเซลล์รวมทั้งไฟล์ เริ่มหน่วงเมื่อมีสูตรซับซ้อนหลักหมื่นแถว (แก้ด้วย BigQuery Connected Sheets)',
    winner: 'Excel',
  },
  {
    topic: 'การทำงานร่วมกัน (Collaboration)',
    excel: 'Co-authoring ผ่าน OneDrive/SharePoint ได้ แต่ต้องระวังเรื่อง Filter ชนกัน',
    sheets: 'Real-time ระดับมิลลิวินาที, มี Filter Views ส่วนตัว, Smart Chips (@) และ Version History ละเอียด',
    winner: 'Sheets',
  },
  {
    topic: 'ดึงและรวมข้อมูล (ETL & Cross-File)',
    excel: 'Power Query (Get & Transform) รวมไฟล์ทั้งโฟลเดอร์, Unpivot, Merge ได้ลึกและไม่กินแรงชีต',
    sheets: 'IMPORTRANGE + QUERY ดึงข้ามไฟล์ด้วยสูตรเดียว เหมาะกับข้อมูลออนไลน์ที่อัปเดตสด',
    winner: 'Both',
  },
  {
    topic: 'SQL & Regular Expressions',
    excel: 'ไม่มี QUERY แบบ SQL ในเซลล์ และ REGEX เพิ่งทยอยเข้าเฉพาะ Microsoft 365 Insider/บางฟังก์ชัน',
    sheets: 'มี QUERY() (SQL-like) และ REGEXMATCH / REGEXEXTRACT / REGEXREPLACE ใช้ได้ทุกคนฟรี',
    winner: 'Sheets',
  },
  {
    topic: 'Dynamic Arrays & สูตรอัตโนมัติ',
    excel: 'Spill อัตโนมัติเมื่อกด Enter, มี GROUPBY/PIVOTBY/TAKE/DROP/XLOOKUP',
    sheets: 'ต้องครอบ ARRAYFORMULA() เพื่อให้สูตรไหลลงทั้งคอลัมน์, รองรับ XLOOKUP, SORTN, SPARKLINE',
    winner: 'Excel',
  },
  {
    topic: 'Automation & AI',
    excel: 'VBA Macros, Office Scripts, Python in Excel (=PY()), Copilot in Excel',
    sheets: 'Google Apps Script (JavaScript รันบนคลาวด์ตั้งเวลาได้ฟรี), AppSheet, Gemini in Sheets',
    winner: 'Both',
  },
];

export const FORMULA_SHORTCUT_TRANSLATOR = [
  {
    task: 'วางเฉพาะค่า (Paste Values)',
    excel: 'Ctrl + Alt + V (Win) / Control + Cmd + V (Mac)',
    sheets: 'Ctrl + Shift + V (Win) / Cmd + Shift + V (Mac)',
    note: 'Sheets กดสั้นกว่าและวางเฉพาะค่าทันทีโดยไม่เปิด Dialog',
  },
  {
    task: 'เปิด/ปิดตัวกรอง (Toggle Filter)',
    excel: 'Ctrl + Shift + L (Win) / Cmd + Shift + F (Mac)',
    sheets: 'Ctrl + Alt + R (Win) / Cmd + Option + R (Mac)',
    note: 'ใน Sheets แนะนำใช้ Filter Views เพื่อไม่ให้รบกวนคนอื่น',
  },
  {
    task: 'แยกข้อความด้วยตัวคั่น',
    excel: '=TEXTSPLIT(A2, ",")',
    sheets: '=SPLIT(A2, ",")',
    note: 'ทำงานคล้ายกัน แต่ใน Sheets ใช้ร่วมกับ ARRAYFORMULA ได้',
  },
  {
    task: 'กรองข้อมูลหลายเงื่อนไข (AND)',
    excel: '=FILTER(A2:C10, (B2:B10="North")*(C2:C10>1000))',
    sheets: '=FILTER(A2:C10, B2:B10="North", C2:C10>1000)',
    note: 'Excel ใช้ * คูณเงื่อนไข, Sheets ใช้จุลภาค (,) คั่นเงื่อนไขได้เลย',
  },
  {
    task: 'ต่อหลายตารางแนวตั้ง',
    excel: '=VSTACK(Jan!A2:D10, Feb!A2:D10)',
    sheets: '={Jan!A2:D10; Feb!A2:D10}  (หรือ VSTACK)',
    note: 'Sheets ใช้ปีกกา { ; } ต่อแนวตั้งและ { , } ต่อแนวนอนได้ด้วย',
  },
  {
    task: 'กราฟจิ๋วในเซลล์ (Sparkline)',
    excel: 'Insert > Sparklines (เมนู UI)',
    sheets: '=SPARKLINE(B2:G2, {"charttype","column"})',
    note: 'Sheets เขียนเป็นสูตร ปรับแต่ง Progress Bar ได้ยืดหยุ่นมาก',
  },
  {
    task: 'สรุปตารางแบบ Dynamic',
    excel: '=GROUPBY(A2:A50, C2:C50, SUM, 3)',
    sheets: '=QUERY(A1:C50, "SELECT A, SUM(C) GROUP BY A", 1)',
    note: 'GROUPBY ใหม่ใน Excel 365 vs QUERY ที่เป็นจุดแข็งดั้งเดิมของ Sheets',
  },
  {
    task: 'ดึงข้อมูลจากไฟล์อื่น',
    excel: 'Power Query (Get Data > From Workbook)',
    sheets: '=IMPORTRANGE("url", "Sheet1!A1:D50")',
    note: 'IMPORTRANGE ซิงค์สดบนเว็บ แต่ไม่ควรใช้เกินจำเป็นในไฟล์เดียว',
  },
];
