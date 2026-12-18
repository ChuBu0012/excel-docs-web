import type { ExcelModule, FormulaItem, ShortcutRow } from '../types/knowledge';

export const SHORTCUTS_CATALOG: ShortcutRow[] = [
  // Navigation & Selection
  {
    category: 'Navigation & Selection',
    action: 'กระโดดไปขอบสุดของกลุ่มข้อมูล (Jump to Edge)',
    win: 'Ctrl + Arrow',
    mac: 'Cmd + Arrow',
    tip: 'เลื่อนข้ามตารางใหญ่ได้ในครั้งเดียว หากเซลล์ถัดไปว่างจะข้ามไปขอบถัดไป',
  },
  {
    category: 'Navigation & Selection',
    action: 'เลือกคลุมถึงขอบสุดของข้อมูล (Select to Edge)',
    win: 'Ctrl + Shift + Arrow',
    mac: 'Cmd + Shift + Arrow',
    tip: 'คลุมทั้งคอลัมน์/แถวที่มีข้อมูลต่อเนื่องโดยไม่ต้องลากเมาส์',
  },
  {
    category: 'Navigation & Selection',
    action: 'เลือกตารางปัจจุบัน / ทั้งชีต (Select Region / All)',
    win: 'Ctrl + A',
    mac: 'Cmd + A',
    tip: 'กด 1 ครั้งเลือกทั้งตาราง, กดซ้ำครั้งที่ 2 เลือกทั้ง Worksheet',
  },
  {
    category: 'Navigation & Selection',
    action: 'เลือกทั้งแถว / ทั้งคอลัมน์ (Entire Row / Column)',
    win: 'Shift + Space / Ctrl + Space',
    mac: 'Shift + Space / Control + Space',
    tip: 'ใช้ก่อนกดแทรกหรือลบแถว/คอลัมน์ได้เร็วมาก',
  },
  {
    category: 'Navigation & Selection',
    action: 'เปิดหน้าต่าง Go To (Go To / Special)',
    win: 'Ctrl + G (หรือ F5)',
    mac: 'Control + G (หรือ F5)',
    tip: 'กด Special... เพื่อเลือกเฉพาะ Blank cells, Formulas, หรือ Visible cells',
  },
  {
    category: 'Navigation & Selection',
    action: 'สลับชีตถัดไป / ก่อนหน้า (Switch Sheet)',
    win: 'Ctrl + PgDn / PgUp',
    mac: 'Option + Right / Left Arrow',
    tip: 'บน MacBook ที่ไม่มี PgUp/PgDn ใช้ Option + ลูกศรซ้าย/ขวา',
  },
  {
    category: 'Navigation & Selection',
    action: 'เลือกเฉพาะเซลล์ที่มองเห็น (Select Visible Cells Only)',
    win: 'Alt + ;',
    mac: 'Cmd + Shift + Z',
    tip: 'ใช้ก่อน Copy ตารางที่ Filter หรือซ่อนแถวอยู่ เพื่อไม่ให้ข้อมูลที่ซ่อนติดไปด้วย',
  },
  // Editing & Data Entry
  {
    category: 'Editing & Data Entry',
    action: 'วางแบบพิเศษ (Paste Special)',
    win: 'Ctrl + Alt + V',
    mac: 'Control + Cmd + V',
    tip: 'เลือกวางเฉพาะ Values (ไม่ติดสูตร), Formats, หรือ Transpose',
  },
  {
    category: 'Editing & Data Entry',
    action: 'เติมข้อมูลลงล่าง / ไปขวา (Fill Down / Right)',
    win: 'Ctrl + D / Ctrl + R',
    mac: 'Control + D / Control + R',
    tip: 'คลุมจากเซลล์ต้นฉบับลงมาถึงปลายทางแล้วกดเพื่อคัดลอกค่าและสูตรทันที',
  },
  {
    category: 'Editing & Data Entry',
    action: 'เติมข้อมูลตามรูปแบบอัตโนมัติ (Flash Fill)',
    win: 'Ctrl + E',
    mac: 'Control + E',
    tip: 'พิมพ์ตัวอย่าง 1–2 แถวในคอลัมน์ติดกันแล้วกด เพื่อแยก/รวมข้อความอัตโนมัติ',
  },
  {
    category: 'Editing & Data Entry',
    action: 'เข้าโหมดแก้ไขในเซลล์ (Edit Active Cell)',
    win: 'F2',
    mac: 'Control + U (หรือ Fn + F2)',
    tip: 'เคอร์เซอร์จะกระโดดเข้าไปท้ายข้อความในเซลล์ทันที',
  },
  {
    category: 'Editing & Data Entry',
    action: 'แทรก / ลบ แถวหรือคอลัมน์ (Insert / Delete)',
    win: 'Ctrl + Shift + + / Ctrl + -',
    mac: 'Control + Shift + = / Control + -',
    tip: 'เลือกทั้งแถวหรือคอลัมน์ก่อนกด จะแทรก/ลบทันทีโดยไม่ถาม Dialog',
  },
  {
    category: 'Editing & Data Entry',
    action: 'ขึ้นบรรทัดใหม่ในเซลล์ (New Line Inside Cell)',
    win: 'Alt + Enter',
    mac: 'Control + Option + Return',
    tip: 'แบ่งบรรทัดในเซลล์เดียวกันโดยไม่หลุดออกจากเซลล์',
  },
  {
    category: 'Editing & Data Entry',
    action: 'ใส่วันที่ / เวลาปัจจุบันแบบคงที่ (Static Date / Time)',
    win: 'Ctrl + ; / Ctrl + Shift + ;',
    mac: 'Control + ; / Control + Shift + ;',
    tip: 'ได้ค่าคงที่ไม่เปลี่ยนตามวันเหมือนสูตร =TODAY()',
  },
  // Formatting
  {
    category: 'Formatting',
    action: 'เปิดหน้าต่าง Format Cells',
    win: 'Ctrl + 1',
    mac: 'Cmd + 1',
    tip: 'เข้าถึง Number, Alignment, Border, Fill และ Protection ในหน้าเดียว',
  },
  {
    category: 'Formatting',
    action: 'รูปแบบสกุลเงิน / เปอร์เซ็นต์ / จุลภาค',
    win: 'Ctrl + Shift + $ / % / !',
    mac: 'Control + Shift + $ / % / !',
    tip: '$ = สกุลเงิน, % = เปอร์เซ็นต์, ! = คั่นหลักพันทศนิยม 2 ตำแหน่ง',
  },
  // Formulas
  {
    category: 'Formulas & Calculation',
    action: 'หาผลรวมอัตโนมัติ (AutoSum)',
    win: 'Alt + =',
    mac: 'Cmd + Shift + T',
    tip: 'วางเคอร์เซอร์ใต้คอลัมน์หรือขวาสุดของแถวตัวเลขแล้วกดเพื่อสร้าง =SUM(...)',
  },
  {
    category: 'Formulas & Calculation',
    action: 'สลับล็อกเซลล์ $ (Toggle Absolute Reference)',
    win: 'F4',
    mac: 'Cmd + T (หรือ Fn + F4)',
    tip: 'วนลูป A1 → $A$1 → A$1 → $A1 ขณะแก้ไขสูตร',
  },
  {
    category: 'Formulas & Calculation',
    action: 'แสดงสูตรทั้งหมดในชีต (Show / Hide Formulas)',
    win: 'Ctrl + ~',
    mac: 'Control + `',
    tip: 'ใช้ตรวจเช็กสูตรทั้งชีตเพื่อหาเซลล์ที่คีย์ตัวเลขทับสูตร',
  },
  {
    category: 'Formulas & Calculation',
    action: 'เปิด Name Manager (จัดการชื่อช่วง)',
    win: 'Ctrl + F3',
    mac: 'Cmd + F3',
    tip: 'สร้าง แก้ไข หรือลบ Named Ranges ที่ใช้อ้างอิงแทน $A$1',
  },
  {
    category: 'Formulas & Calculation',
    action: 'คำนวณใหม่ / Evaluate ส่วนของสูตร',
    win: 'F9',
    mac: 'Fn + F9',
    tip: 'ลากคลุมส่วนย่อยใน Formula Bar แล้วกด F9 เพื่อดูผลลัพธ์เฉพาะจุดนั้น (กด Esc เพื่อยกเลิก)',
  },
  {
    category: 'Formulas & Calculation',
    action: 'ทำซ้ำคำสั่งล่าสุด (Repeat Last Action)',
    win: 'F4',
    mac: 'Cmd + Y',
    tip: 'ใช้ซ้ำการใส่สี, แทรกแถว หรือจัดรูปแบบโดยไม่ต้องคลิกเมนูใหม่ (นอก Formula Bar)',
  },
  // Tables & Workbook
  {
    category: 'Tables, Filter & Workbook',
    action: 'สร้าง Excel Table (Create Table)',
    win: 'Ctrl + T',
    mac: 'Cmd + T (หรือ Control + T)',
    tip: 'แปลงช่วงข้อมูลเป็น Table อัจฉริยะ (ขยายสูตร/กราฟ/Pivot อัตโนมัติ)',
  },
  {
    category: 'Tables, Filter & Workbook',
    action: 'เปิด/ปิดตัวกรอง (Toggle Filter)',
    win: 'Ctrl + Shift + L',
    mac: 'Cmd + Shift + F',
    tip: 'เปิด/ปิดลูกศร Filter หรือใช้ล้าง Filter ทั้งหมดได้ใน 2 กด',
  },
  {
    category: 'Tables, Filter & Workbook',
    action: 'ค้นหา / แทนที่ (Find / Replace)',
    win: 'Ctrl + F / Ctrl + H',
    mac: 'Cmd + F / Control + H',
    tip: 'ใช้แก้คำผิดหรือเปลี่ยนชื่อชีตในสูตรทั้งตารางรวดเดียว',
  },
  {
    category: 'Tables, Filter & Workbook',
    action: 'เปิด/ปิด Total Row ใน Excel Table',
    win: 'Ctrl + Shift + T',
    mac: 'Control + Shift + T',
    tip: 'เพิ่มแถวสรุปท้ายตารางที่ใช้ SUBTOTAL คำนวณเฉพาะแถวที่ผ่าน Filter',
  },
  {
    category: 'Tables, Filter & Workbook',
    action: 'สร้างกราฟทันทีบนชีต (Quick Embedded Chart)',
    win: 'Alt + F1',
    mac: 'Fn + Option + F1',
    tip: 'คลิกในตารางแล้วกดเพื่อสร้าง Column Chart ทันที',
  },
];

export const CUSTOM_FORMATS_CATALOG = [
  { code: '#,##0', sample: '15000', display: '15,000', usage: 'คั่นหลักพัน ไม่มีทศนิยม' },
  { code: '#,##0.00;[Red](#,##0.00);"-"', sample: '-2500', display: '(2,500.00) สีแดง', usage: 'มาตรฐานงบการเงิน (เลข 0 แสดงเป็น -)' },
  { code: '#,##0 "บาท"', sample: '5000', display: '5,000 บาท', usage: 'ใส่หน่วยโดยยังนำไป SUM() ต่อได้' },
  { code: '#,##0,,"M"', sample: '2500000', display: '3M', usage: 'ย่อหลักล้านสำหรับกราฟและ Dashboard' },
  { code: '00000', sample: '45', display: '00045', usage: 'คงเลข 0 นำหน้ารหัสพนักงาน/ไปรษณีย์' },
  { code: 'dd-mmm-yyyy', sample: '2026-01-05', display: '05-Jan-2026', usage: 'วันที่แบบสากลไม่สับสนวัน/เดือน' },
];

export const ERRORS_CATALOG = [
  { code: '#DIV/0!', cause: 'หารด้วย 0 หรือหารด้วยเซลล์ว่าง', fix: 'ครอบด้วย =IFERROR(A2/B2, 0)' },
  { code: '#VALUE!', cause: 'นำข้อความมา + / - ตรงๆ หรือช่วงใน SUMIFS ขนาดไม่เท่ากัน', fix: 'ใช้ SUM() แทน +, ล้างช่องว่างด้วย TRIM()' },
  { code: '#NAME?', cause: 'พิมพ์ชื่อฟังก์ชันผิด หรือลืมฟันหนู "..." ครอบข้อความ', fix: 'ตรวจตัวสะกดสูตรและใส่ "..." ครอบข้อความ' },
  { code: '#REF!', cause: 'ลบแถวหรือคอลัมน์ที่สูตรอ้างอิงอยู่', fix: 'กด Ctrl+Z / Cmd+Z ทันที หรือแก้ช่วงอ้างอิงใหม่' },
  { code: '#N/A', cause: 'หาค่าไม่พบใน XLOOKUP / VLOOKUP / MATCH', fix: 'เช็ก Text vs Number, TRIM(), หรือใส่ if_not_found' },
  { code: '#SPILL!', cause: 'มีค่าขวางทาง Dynamic Array หรือวางสูตรไว้ใน Excel Table', fix: 'ลบเซลล์ที่ขวางออก หรือย้ายสูตรออกนอก Table' },
  { code: '#CALC!', cause: 'สูตร Dynamic Array คืนค่าว่าง (เช่น FILTER ไม่เจอ) หรือ LAMBDA ผิดรูป', fix: 'ใส่ค่าสำรองใน argument สุดท้าย เช่น =FILTER(..., "ไม่พบข้อมูล")' },
  { code: '#NUM!', cause: 'ค่าตัวเลขผิดหลักคณิตศาสตร์ หรือใหญ่/เล็กเกินขีดจำกัด (เช่น SQRT(-1))', fix: 'ตรวจสอบค่าติดลบหรือปรับช่วงตัวเลขเริ่มต้นในสูตร' },
];

export const FORMULAS_CATALOG: FormulaItem[] = [
  {
    name: 'SUM / AVERAGE / COUNT',
    syntax: '=SUM(B2:B10)',
    purpose: 'รวมผลบวก หาค่าเฉลี่ย และนับเฉพาะเซลล์ตัวเลข (COUNTA นับทุกช่องไม่ว่าง)',
    example: '=AVERAGE(B2:B10)',
    result: '1,640.33',
    level: 'Essential',
    category: 'Math & Filter',
  },
  {
    name: 'SUBTOTAL & AGGREGATE',
    syntax: '=SUBTOTAL(109, B2:B100)',
    purpose: 'รวมค่าเฉพาะแถวที่มองเห็นหลัง Filter (109 = SUM ไม่รวมแถวที่ซ่อน); AGGREGATE ข้าม Error ได้ด้วย',
    example: '=AGGREGATE(9, 7, B2:B100)',
    result: 'Sum (skip hidden & errors)',
    level: 'Essential',
    category: 'Math & Filter',
  },
  {
    name: 'SUMPRODUCT',
    syntax: '=SUMPRODUCT(qty_range, price_range)',
    purpose: 'คูณค่าทีละคู่แล้วบวกรวมในสูตรเดียว (เช่น ยอดขายรวม หรือ ค่าเฉลี่ยถ่วงน้ำหนัก)',
    example: '=SUMPRODUCT(E2:E9, F2:F9)',
    result: '269,100',
    level: 'Essential',
    category: 'Math & Filter',
  },
  {
    name: 'SUMIFS / COUNTIFS / MAXIFS',
    syntax: '=SUMIFS(sum_range, criteria_range1, criteria1, ...)',
    purpose: 'บวก นับ เฉลี่ย หรือหาค่าสูงสุด/ต่ำสุดแบบมีหลายเงื่อนไข (1–127 เงื่อนไข)',
    example: '=SUMIFS(C2:C5, A2:A5, "North", B2:B5, "Laptop*")',
    result: '105,000',
    level: 'Essential',
    category: 'Math & Filter',
  },
  {
    name: 'ROUND / ROUNDUP / ROUNDDOWN',
    syntax: '=ROUND(number, num_digits)  |  =MROUND(number, multiple)',
    purpose: 'ปัดเศษจริงที่ค่าตัวเลข (ไม่ใช่แค่ซ่อนทศนิยม) ป้องกันผลรวมใบเสนอราคาคลาดเคลื่อน',
    example: '=ROUND(125.678, 2)',
    result: '125.68',
    level: 'Essential',
    category: 'Math & Filter',
  },
  {
    name: 'AND / OR / NOT',
    syntax: '=IF(AND(B2>=50000, C2="Paid"), "Bonus", "No")',
    purpose: 'รวมเงื่อนไขตรรกะ: AND ต้องจริงทุกข้อ, OR จริงอย่างน้อย 1 ข้อ, NOT กลับค่า TRUE/FALSE',
    example: '=OR(A2="VIP", B2>100000)',
    result: 'TRUE / FALSE',
    level: 'Essential',
    category: 'Logical',
  },
  {
    name: 'IF / IFS / SWITCH',
    syntax: '=IFS(B2>=100000,"Gold", B2>=50000,"Silver", TRUE,"Bronze")',
    purpose: 'ตรวจสอบเงื่อนไขเดี่ยว หลายเงื่อนไข (IFS) หรือจับคู่ค่าตรงตัวแบบสั้น (SWITCH)',
    example: '=SWITCH(A2, "N","North", "S","South", "Other")',
    result: 'North',
    level: 'Essential',
    category: 'Logical',
  },
  {
    name: 'IFERROR & IFNA',
    syntax: '=IFERROR(value, value_if_error)',
    purpose: 'ดักจับ Error ทุกชนิด (IFERROR) หรือเฉพาะ #N/A จาก Lookup (IFNA)',
    example: '=IFERROR(B2/C2, 0)',
    result: '0',
    level: 'Essential',
    category: 'Logical',
  },
  {
    name: 'XLOOKUP',
    syntax: '=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])',
    purpose: 'ค้นหาและดึงค่าได้ทั้งซ้าย-ขวา เป็น Exact Match อัตโนมัติ (แทน VLOOKUP)',
    example: '=XLOOKUP(F2, $B$2:$B$4, $A$2:$A$4, "ไม่พบรหัส")',
    result: 'Suda',
    level: 'Modern 365',
    category: 'Lookup',
  },
  {
    name: 'INDEX + MATCH / XMATCH',
    syntax: '=INDEX(return_col, XMATCH(lookup_val, lookup_col))',
    purpose: 'ดึงค่าแบบ 2 มิติ (แถว+คอลัมน์) หรือใช้ในไฟล์เก่าที่ยังไม่มี XLOOKUP',
    example: '=INDEX(A2:A4, MATCH("E002", B2:B4, 0))',
    result: 'Suda',
    level: 'Essential',
    category: 'Lookup',
  },
  {
    name: 'TEXT & TEXTJOIN & TRIM',
    syntax: '=TEXTJOIN(", ", TRUE, A2:C2)  |  =TEXT(B2, "#,##0.00")',
    purpose: 'เชื่อมข้อความข้ามช่องว่าง, ล้างเว้นวรรคเกิน (TRIM) และจัดรูปแบบตัวเลข/วันที่ในข้อความ (TEXT)',
    example: '="ยอดขาย: " & TEXT(15000, "#,##0")',
    result: 'ยอดขาย: 15,000',
    level: 'Modern 365',
    category: 'Text & Date',
  },
  {
    name: 'TEXTSPLIT / TEXTBEFORE / TEXTAFTER',
    syntax: '=TEXTBEFORE(A2, "-")  |  =TEXTSPLIT(A2, ",")',
    purpose: 'แยกข้อความด้วยตัวคั่นแบบ Dynamic ใน Excel 365 (แทน Text to Columns และ LEFT/MID ที่ซับซ้อน)',
    example: '=TEXTAFTER("TH-2026-045", "-")',
    result: '2026-045',
    level: 'Modern 365',
    category: 'Text & Date',
  },
  {
    name: 'VALUE / SUBSTITUTE / CLEAN',
    syntax: '=VALUE(SUBSTITUTE(A2, ",", ""))  |  =CLEAN(A2)',
    purpose: 'แปลงตัวเลขที่ติด Text, แทนที่อักขระเฉพาะจุด และลบอักขระควบคุมที่มองไม่เห็น',
    example: '=SUBSTITUTE("081-234-5678", "-", "")',
    result: '0812345678',
    level: 'Essential',
    category: 'Text & Date',
  },
  {
    name: 'EOMONTH / EDATE / NETWORKDAYS',
    syntax: '=EOMONTH(start_date, 0)  |  =NETWORKDAYS(start, end, [holidays])',
    purpose: 'หาวันสิ้นเดือน เลื่อนเดือน หรือนับจำนวนวันทำงานจริง (ตัดเสาร์-อาทิตย์และวันหยุด)',
    example: '=NETWORKDAYS("2026-01-01", "2026-01-31")',
    result: '22 วันทำงาน',
    level: 'Essential',
    category: 'Text & Date',
  },
  {
    name: 'FILTER + SORT / SORTBY',
    syntax: '=SORT(FILTER(array, include, [if_empty]), sort_index, -1)',
    purpose: 'กรองข้อมูลทั้งตารางแบบ Dynamic Spill และเรียงลำดับอัตโนมัติ',
    example: '=SORT(FILTER(A2:C5,(B2:B5="North")*(C2:C5>20000),"None"),3,-1)',
    result: 'Spills 2 rows',
    level: 'Modern 365',
    category: 'Dynamic 365',
  },
  {
    name: 'UNIQUE / TAKE / VSTACK',
    syntax: '=TAKE(SORT(UNIQUE(A2:A50)), 5)',
    purpose: 'ดึงค่าไม่ซ้ำ, ตัดเอา Top N แถว (TAKE/DROP) และต่อหลายตารางแนวตั้ง (VSTACK)',
    example: '=VSTACK(Jan!A2:D10, Feb!A2:D10)',
    result: 'Combined table',
    level: 'Modern 365',
    category: 'Dynamic 365',
  },
  {
    name: 'LET',
    syntax: '=LET(sales, SUM(B2:B10), IF(sales>100000, sales*0.1, 0))',
    purpose: 'ตั้งชื่อตัวแปรภายในสูตรเพื่อให้อ่านง่ายและลดการคำนวณซ้ำในสูตรยาว',
    example: '=LET(x, B2*C2, x*(1+7%))',
    result: 'Readable formula',
    level: 'Modern 365',
    category: 'Dynamic 365',
  },
  {
    name: 'GROUPBY & PIVOTBY',
    syntax: '=GROUPBY(row_fields, values, function, [header_mode])',
    purpose: 'สรุปผลรวม/นับ/เฉลี่ยแบบ PivotTable ด้วยสูตรเดียว อัปเดตอัตโนมัติไม่ต้องกด Refresh',
    example: '=GROUPBY(A2:A50, C2:C50, SUM, 3)',
    result: 'Dynamic summary table',
    level: 'Modern 365',
    category: 'Dynamic 365',
  },
  {
    name: 'HSTACK / CHOOSECOLS',
    syntax: '=HSTACK(array1, array2)  |  =CHOOSECOLS(array, 1, 3)',
    purpose: 'ต่อหลายตารางในแนวนอน (HSTACK) หรือเลือกดึงเฉพาะคอลัมน์ที่ต้องการ (CHOOSECOLS)',
    example: '=CHOOSECOLS(A2:E10, 1, 4, 5)',
    result: '3 selected columns',
    level: 'Modern 365',
    category: 'Dynamic 365',
  },
  {
    name: 'LAMBDA & SCAN',
    syntax: '=LAMBDA(price, price*1.07)(500)',
    purpose: 'สร้างฟังก์ชันใหม่ไว้ใช้ซ้ำใน Name Manager (LAMBDA) หรือคำนวณสะสมรายแถว (SCAN)',
    example: '=SCAN(0, B2:B6, LAMBDA(acc, x, acc+x))',
    result: 'Running Total array',
    level: 'Advanced',
    category: 'Dynamic 365',
  },
  {
    name: 'PMT / XNPV / XIRR',
    syntax: '=PMT(rate/12, nper, -pv)  |  =XIRR(values, dates)',
    purpose: 'คำนวณค่างวดผ่อนชำระรายเดือน (PMT), มูลค่าปัจจุบันสุทธิ (XNPV) และผลตอบแทนโครงการ (XIRR)',
    example: '=PMT(6%/12, 36, -500000)',
    result: '15,210.97 / เดือน',
    level: 'Advanced',
    category: 'Finance & Stats',
  },
  {
    name: 'RANK.EQ / STDEV.S',
    syntax: '=RANK.EQ(B2, $B$2:$B$20, 0)  |  =STDEV.S(B2:B20)',
    purpose: 'จัดอันดับคะแนน/ยอดขาย (RANK.EQ) และวัดการกระจายตัวของข้อมูล (Standard Deviation)',
    example: '=RANK.EQ(C2, $C$2:$C$10, 0)',
    result: '1 (อันดับที่ 1)',
    level: 'Essential',
    category: 'Finance & Stats',
  },
];

export const EXCEL_MODULES: ExcelModule[] = [
  {
    id: 'basics-grid',
    number: '01',
    title: 'Basics, Grid, Freeze Panes & Protection',
    shortTitle: 'Basics & Grid',
    subtitle: 'โครงสร้าง Workbook, กฎ Row/Col/Cell, การตรึงแนว (Freeze Panes), ตั้งค่าพิมพ์ และล็อกชีต',
    badge: 'Foundation',
    estimatedMinutes: 15,
    keyFormulaOrRule: 'Freeze Panes Rule: เลือกเซลล์ "ใต้แถวที่ต้องการล็อก" และ "ขวาของคอลัมน์ที่ต้องการล็อก"',
    sections: [
      {
        id: 'workspace-hierarchy',
        title: '1. Workspace & Grid (Workbook, Row, Col, Cell)',
        summary:
          'ทำความเข้าใจโครงสร้างไฟล์ Workbook (.xlsx), Worksheet, ชื่อเซลล์ (Cell Address) และขนาดของตาราง Grid',
        keyPoints: [
          'Workbook (.xlsx) คือ 1 ไฟล์งาน บรรจุได้หลาย Worksheet (Sheet tab ด้านล่างตั้งชื่อได้สูงสุด 31 ตัวอักษร)',
          'Grid มี 16,384 Columns (A ถึง XFD) และ 1,048,576 Rows (1 ถึง 1,048,576)',
          'Name Box (มุมซ้ายบน) แสดง Active Cell และใช้พิมพ์ตำแหน่งเพื่อกระโดดข้ามชีตทันที เช่น พิมพ์ Z100 แล้วกด Enter',
          'Status Bar ด้านล่างสรุปผล Sum / Average / Count อัตโนมัติทันทีที่ลากคลุมตัวเลข',
        ],
        table: {
          headers: ['องค์ประกอบ', 'รายละเอียด (Microsoft 365)', 'หมายเหตุสำคัญ'],
          rows: [
            ['Column', 'A ถึง XFD (16,384 columns)', 'ไฟล์เก่า .xls มีแค่ 256 คอลัมน์'],
            ['Row', '1 ถึง 1,048,576 rows', 'ไฟล์เก่า .xls มีแค่ 65,536 แถว'],
            ['Cell Address', 'จุดตัด Column + Row เช่น B3', 'รวมกว่า 1.7 หมื่นล้านเซลล์ต่อชีต'],
            ['Range', 'กลุ่มเซลล์ต่อเนื่อง เช่น A1:D10', 'อ้างอิงจากมุมซ้ายบนถึงขวาล่าง'],
          ],
        },
      },
      {
        id: 'data-types-alignment',
        title: '2. Data Types & Alignment (Center Across Selection)',
        summary:
          'แยกแยะชนิดข้อมูลจากตำแหน่งชิดซ้าย/ขวาอัตโนมัติ และวิธีจัดกลางหัวตารางโดยไม่ใช้ Merge & Center',
        keyPoints: [
          'Text ชิดซ้ายอัตโนมัติ ส่วน Number / Currency / Date ชิดขวาอัตโนมัติ (ถ้าวันที่ชิดซ้าย แปลว่า Excel มองเป็น Text)',
          'เลี่ยง Merge & Center เพราะทำให้ Sort/Filter และเขียนสูตรพัง ให้ใช้ Center Across Selection แทน (Format Cells > Alignment)',
          'AutoFit Column Width: ดับเบิลคลิกเส้นแบ่งหัวคอลัมน์ (หรือกด Select All มุมซ้ายบนแล้วดับเบิลคลิกปรับทั้งชีต)',
        ],
        proTip:
          'ขึ้นบรรทัดใหม่ในเซลล์ (Manual Line Break): Windows กด Alt + Enter | Mac กด Control + Option + Return',
      },
      {
        id: 'cell-styling-formatting',
        title: '3. Cell Styling & Custom Number Formatting',
        summary:
          'จัดหน้าตาตารางให้เป็นมืออาชีพด้วย Number Format, Borders, Fill, Format Painter และ Custom Format ที่เปลี่ยนแค่การแสดงผลโดยไม่กระทบค่าจริง',
        formulaHighlight: 'Custom Number Format (4 ส่วน): Positive; Negative; Zero; Text  เช่น  #,##0;(#,##0);"-"',
        interactiveId: 'custom-format-lab',
        keyPoints: [
          'Format Painter (แปรงทาสี): คลิก 1 ครั้งเพื่อคัดลอกสไตล์ไปวาง 1 จุด — ดับเบิลคลิกเพื่อวางได้หลายจุดต่อเนื่อง (กด Esc เพื่อยกเลิก)',
          'Currency vs Accounting: Currency วางสัญลักษณ์สกุลเงินชิดตัวเลข ส่วน Accounting จัดสัญลักษณ์ชิดซ้ายและตัวเลขชิดขวาเป็นแนวตรง (เหมาะกับงบการเงิน)',
          'Custom Number Format (Ctrl+1 / Cmd+1 > Custom): ใส่หน่วยต่อท้ายโดยยังบวกลบได้ เช่น #,##0 "ชิ้น" หรือแสดงเลขติดลบเป็นสีแดง #,##0;[Red](#,##0);"-"',
          'Borders & Fill Best Practice: ใช้เส้นขอบบางสีเทาอ่อนแทนเส้นดำทึบ, ใช้แถบหัวตารางสีเข้มตัวอักษรขาว และปิด Gridlines (View > Gridlines) ตอนนำเสนอ',
        ],
        table: {
          headers: ['Custom Format Code', 'ค่าจริงในเซลล์', 'ผลที่แสดงบนหน้าจอ', 'การใช้งาน'],
          rows: [
            ['#,##0', '15000', '15,000', 'คั่นหลักพัน ไม่มีทศนิยม'],
            ['#,##0.00;[Red](#,##0.00);"-"', '-2500', '(2,500.00) สีแดง', 'มาตรฐานรายงานการเงิน (เลข 0 แสดงเป็น -)'],
            ['#,##0 "บาท"', '5000', '5,000 บาท', 'ใส่หน่วยโดยยังนำไป SUM() ต่อได้'],
            ['0.0%', '0.156', '15.6%', 'เปอร์เซ็นต์ทศนิยม 1 ตำแหน่ง'],
            ['dd-mmm-yyyy', '2026-01-05', '05-Jan-2026', 'วันที่แบบสากลไม่สับสนวัน/เดือน'],
            ['00000', '45', '00045', 'คงเลข 0 นำหน้ารหัสพนักงาน/ไปรษณีย์'],
          ],
        },
        proTip:
          'ห้ามพิมพ์คำว่า "บาท" หรือ "ชิ้น" ต่อท้ายตัวเลขตรงๆ ในเซลล์ เพราะ Excel จะมองเป็น Text และคำนวณไม่ได้ ให้ใช้ Custom Number Format #,##0 "บาท" แทนเสมอ',
      },
      {
        id: 'autofill-flashfill',
        title: '4. AutoFill & Flash Fill (Ctrl+E)',
        summary:
          'ประหยัดเวลาการกรอกข้อมูลซ้ำๆ ด้วย Fill Handle และ Flash Fill ที่เรียนรู้รูปแบบจากตัวอย่างอัตโนมัติ',
        formulaHighlight: 'Flash Fill Shortcut: Ctrl + E (ใช้ได้ทั้ง Windows และ Mac)',
        keyPoints: [
          'AutoFill (Fill Handle): ลากจุดสี่เหลี่ยมมุมขวาล่างของเซลล์เพื่อคัดลอกสูตรหรือเติมลำดับเลข/วันที่',
          'Flash Fill (Ctrl+E): พิมพ์ตัวอย่างผลลัพธ์ 1–2 แถวในคอลัมน์ติดกันแล้วกด Ctrl+E เพื่อแยก/รวมข้อความทั้งคอลัมน์',
        ],
      },
      {
        id: 'freeze-panes',
        title: '5. Freeze Panes & Split View (การตรึงแถว/คอลัมน์)',
        summary:
          'ล็อกหัวตารางหรือคอลัมน์รหัสพนักงานให้อยู่กับที่ขณะเลื่อนดูข้อมูลจำนวนมาก (อยู่ที่แท็บ View > Window)',
        formulaHighlight:
          'กฎตายตัว Freeze Panes: คลิกเซลล์ที่อยู่ "ใต้แถวที่จะล็อก" และ "ขวาของคอลัมน์ที่จะล็อก" (เช่น ล็อกแถว 1-2 และคอลัมน์ A → คลิก B3)',
        interactiveId: 'freeze-panes',
        keyPoints: [
          'Freeze Top Row: ล็อกเฉพาะแถวบนสุด (Row 1)',
          'Freeze First Column: ล็อกเฉพาะคอลัมน์ซ้ายสุด (Column A)',
          'Freeze Panes: ล็อกทั้งแถวบนและคอลัมน์ซ้ายพร้อมกันตามตำแหน่ง Active Cell',
          'Split View (View > Split): แบ่งหน้าจอเป็น Pane ที่เลื่อนอิสระจากกันได้',
        ],
        practiceExercise: {
          title: 'Center Across Selection + Flash Fill + Freeze Panes',
          sampleHeaders: ['A (รหัส)', 'B (ชื่อ-นามสกุล)', 'C (ชื่อแรก)', 'D (ยอดขาย)'],
          sampleRows: [
            ['EMP001', 'Somchai Jaidee', 'Somchai', '15,000'],
            ['EMP002', 'Suda Rakdee', '(กด Ctrl+E)', '24,500'],
          ],
          steps: [
            'คลุม A1:D1 แล้วกด Ctrl+1 (Win) / Cmd+1 (Mac) > Alignment > เลือก Center Across Selection',
            'ที่ C3 พิมพ์ Somchai กด Enter แล้วที่ C4 กด Ctrl+E (Flash Fill) เพื่อดึงชื่อแรกอัตโนมัติ',
            'คลิกเซลล์ B3 (ใต้หัวตารางแถว 2 และขวาของคอลัมน์ A) > View > Freeze Panes > Freeze Panes',
          ],
        },
      },
      {
        id: 'print-page-setup',
        title: '6. Print & Page Setup',
        summary:
          'ตั้งค่าหน้ากระดาษให้พิมพ์ตารางออกมาสวย ไม่ตกขอบ และมีหัวตารางซ้ำอัตโนมัติทุกหน้า',
        keyPoints: [
          'Print Area (Page Layout > Print Area): กำหนดเฉพาะช่วงตารางที่ต้องการพิมพ์',
          'Print Titles (Page Layout > Print Titles): กำหนด Rows to repeat at top เช่น $1:$2 เพื่อให้หัวตารางซ้ำทุกหน้า',
          'Scaling: ใช้ Fit All Columns on One Page ในหน้า Print Preview เพื่อให้ทุกคอลัมน์พอดีความกว้าง 1 หน้า',
          'Orientation: เลือก Landscape (แนวนอน) เมื่อตารางมีคอลัมน์เยอะ',
        ],
      },
      {
        id: 'data-protection',
        title: '7. Data Protection (Protect Sheet & Workbook)',
        summary:
          'ป้องกันไม่ให้ผู้อื่นแก้สูตรหรือลบโครงสร้างชีต โดยยังอนุญาตให้กรอกข้อมูลเฉพาะช่องที่กำหนดได้',
        keyPoints: [
          'Protect Sheet (Review > Protect Sheet): ทุกเซลล์ถูกล็อกเป็นค่าเริ่มต้น — ให้ปลดล็อก (Uncheck Locked) เฉพาะช่องที่ให้กรอกก่อนเปิด Protect Sheet',
          'Protect Workbook Structure (Review > Protect Workbook): ป้องกันการเพิ่ม ลบ เปลี่ยนชื่อ ย้าย หรือซ่อน Sheet tabs',
          'ข้อควรรู้สำหรับ Mac: รหัสผ่านของ Protect Sheet บน Excel for Mac จำกัดความยาวสูงสุด 15 ตัวอักษร',
        ],
      },
      {
        id: 'paste-special-goto',
        title: '8. Paste Special & Go To Special (Ctrl+G)',
        summary:
          'วางเฉพาะ Values โดยไม่ติดสูตร/สี, สลับแกนตาราง (Transpose), เติมช่องว่างทั้งคอลัมน์ และ Copy เฉพาะแถวที่มองเห็นหลัง Filter',
        formulaHighlight: 'Select Visible Cells Only: Alt + ; (Win) | Cmd + Shift + Z (Mac)',
        keyPoints: [
          'Paste Special (Ctrl+Alt+V / Control+Cmd+V): เลือก Values (วางเฉพาะค่า), Formats (วางเฉพาะรูปแบบ) หรือ Transpose (สลับแถวเป็นคอลัมน์)',
          'Select Visible Cells Only: เมื่อ Filter ตารางแล้วจะ Copy ให้กด Alt+; (Win) หรือ Cmd+Shift+Z (Mac) ก่อน Copy เพื่อไม่ให้แถวที่ซ่อนติดไปด้วย',
          'Go To Special (Ctrl+G / Control+G > Special): เลือกเฉพาะ Blank cells เพื่อเติมค่าจากแถวบนรวดเดียว หรือเลือก Formulas เพื่อตรวจหาช่องที่คีย์ทับสูตร',
        ],
        practiceExercise: {
          title: 'เติมช่องว่าง (Blanks) และวาง Values แบบไม่ติดสูตร',
          sampleHeaders: ['A (Department)', 'B (Employee)', 'C (Formula Result)'],
          sampleRows: [
            ['Sales', 'Somchai', '=B2&" - "&A2'],
            ['', 'Suda', '=B3&" - "&A3'],
          ],
          steps: [
            'คลุม A2:A3 > กด Ctrl+G (Win) / Control+G (Mac) > Special > เลือก Blanks > กด OK',
            'พิมพ์ =A2 แล้วกด Ctrl+Enter (Win) / Control+Return (Mac) เพื่อเติมคำว่า Sales ลงช่องว่างทั้งหมดพร้อมกัน',
            'คลุม C2:C3 > Copy > กด Ctrl+Alt+V (Win) / Control+Cmd+V (Mac) > เลือก Values เพื่อแปลงสูตรเป็นข้อความถาวร',
          ],
        },
      },
      {
        id: 'named-ranges',
        title: '9. Named Ranges & Name Manager',
        summary:
          'ตั้งชื่อให้เซลล์หรือช่วงข้อมูล (เช่น VAT_Rate แทน $K$2) เพื่อให้สูตรอ่านง่ายเหมือนภาษาคนและจัดการศูนย์กลางได้ใน Name Manager',
        formulaHighlight: '=B2*(1+VAT_Rate)  |  เปิด Name Manager: Ctrl + F3 (Win) / Cmd + F3 (Mac)',
        keyPoints: [
          'วิธีสร้างเร็วที่สุด: คลิกเซลล์หรือช่วงข้อมูล > พิมพ์ชื่อใน Name Box (มุมซ้ายบน) เช่น VAT_Rate แล้วกด Enter (ห้ามมีเว้นวรรค)',
          'Named Range มีคุณสมบัติเป็น Absolute Reference ($K$2) โดยอัตโนมัติ ไม่ต้องคอยกด F4',
          'Name Manager (Ctrl+F3 / Cmd+F3): ใช้แก้ไขช่วงอ้างอิง ลบชื่อที่ Error (#REF!) หรือกำหนด Scope (Workbook vs Sheet)',
        ],
        practiceExercise: {
          title: 'ตั้งชื่อ VAT_Rate แทน $E$2 ในสูตรคำนวณ',
          sampleHeaders: ['A (Item)', 'B (Price)', 'C (Total)', 'E2 (VAT)'],
          sampleRows: [
            ['Monitor', '7,000', '=B2*(1+VAT_Rate)', '0.07'],
            ['Mouse', '800', '=B3*(1+VAT_Rate)', ''],
          ],
          steps: [
            'คลิกเซลล์ E2 ที่มีค่า 0.07 แล้วคลิกในช่อง Name Box มุมซ้ายบน พิมพ์ VAT_Rate แล้วกด Enter',
            'ที่ C2 พิมพ์ =B2*(1+VAT_Rate) แล้วลากลง C3 จะเห็นว่าไม่ต้องใส่ $ เลย',
          ],
        },
      },
      {
        id: 'file-formats-collab',
        title: '10. File Formats (.xlsx, .csv, .xlsm) & Collaboration',
        summary:
          'เลือกนามสกุลไฟล์ให้ถูกงาน, แก้ปัญหาเปิดไฟล์ .csv ภาษาไทยเป็นภาษาต่างดาว และใช้ Comments vs Notes อย่างถูกต้อง',
        keyPoints: [
          '.xlsx vs .csv vs .xlsm: .xlsx เก็บสูตร/กราฟ/หลายชีตได้, .csv เก็บได้แค่ข้อความล้วน 1 ชีต, .xlsm สำหรับไฟล์ที่มี Macro/VBA',
          'เปิด .csv ภาษาไทยไม่ให้เพี้ยน: อย่าดับเบิลคลิกเปิดตรงๆ ให้ใช้ Data > Get Data > From Text/CSV แล้วเลือก File Origin: 65001: Unicode (UTF-8)',
          'Comments vs Notes (M365): Comments (Threaded) ใช้สนทนาโต้ตอบและ @mention เพื่อนร่วมงาน ส่วน Notes (กล่องเหลือง) ใช้แปะคำอธิบายสั้นๆ บนเซลล์',
          'Version History: เก็บไฟล์บน OneDrive/SharePoint เพื่อย้อนกลับไปดูหรือกู้คืนไฟล์เวอร์ชันก่อนหน้าได้ตลอดเวลา',
        ],
      },
    ],
  },
  {
    id: 'shortcuts',
    number: '02',
    title: 'Essential Keyboard Shortcuts',
    shortTitle: 'Shortcuts',
    subtitle: 'คีย์ลัด Core ที่ใช้จริงทุกวัน แยกเทียบ Windows และ Mac (Control vs Command)',
    badge: 'Speed',
    estimatedMinutes: 10,
    keyFormulaOrRule: 'Mac Note: Copy/Save ใช้ Cmd (⌘) แต่ Fill/Date/Select Col ใช้ Control (⌃) และ F-keys อาจต้องกดคู่ Fn',
    sections: [
      {
        id: 'shortcuts-nav',
        title: '1. Navigation & Selection',
        summary: 'เลิกใช้เมาส์ลากคลุมตารางหมื่นแถว ด้วยคีย์ลัดกระโดดและคลุมถึงขอบข้อมูล',
        keyPoints: [
          'Ctrl/Cmd + Arrow: กระโดดไปขอบตารางในทิศทางนั้นทันที',
          'Ctrl/Cmd + Shift + Arrow: เลือกคลุมข้อมูลตั้งแต่จุดปัจจุบันถึงขอบตาราง',
          'Shift + Space เลือกทั้งแถว / Ctrl+Space (Win) หรือ Control+Space (Mac) เลือกทั้งคอลัมน์',
        ],
        table: {
          headers: ['Action', 'Windows', 'Mac', 'Quick Tip'],
          rows: SHORTCUTS_CATALOG.filter((s) => s.category === 'Navigation & Selection').map((s) => [
            s.action,
            s.win,
            s.mac,
            s.tip,
          ]),
        },
      },
      {
        id: 'shortcuts-edit',
        title: '2. Editing & Data Entry',
        summary: 'คีย์ลัดแก้ไขเซลล์, วางเฉพาะค่า (Paste Special), เติมข้อมูล และใส่วันที่คงที่',
        keyPoints: [
          'Paste Special (Ctrl+Alt+V / Control+Cmd+V): สำคัญที่สุดสำหรับวางเฉพาะ Values ไม่ให้สูตรหรือสีพัง',
          'Flash Fill (Ctrl+E): เติมข้อมูลตามรูปแบบตัวอย่างอัตโนมัติ',
          'Ctrl + ; ใส่วันที่ปัจจุบันแบบค่าคงที่ (ไม่เปลี่ยนตามวันเหมือน TODAY)',
        ],
        table: {
          headers: ['Action', 'Windows', 'Mac', 'Quick Tip'],
          rows: SHORTCUTS_CATALOG.filter((s) => s.category === 'Editing & Data Entry').map((s) => [
            s.action,
            s.win,
            s.mac,
            s.tip,
          ]),
        },
      },
      {
        id: 'shortcuts-format',
        title: '3. Formatting Shortcuts',
        summary: 'จัดรูปแบบตัวเลข สกุลเงิน เปอร์เซ็นต์ และเปิดหน้าต่าง Format Cells ทันที',
        keyPoints: [
          'Ctrl+1 (Win) / Cmd+1 (Mac): เปิดหน้าต่าง Format Cells ครบทุกแท็บในปุ่มเดียว',
          'Ctrl+Shift+! จัดรูปแบบตัวเลขมีจุลภาคและทศนิยม 2 ตำแหน่ง',
        ],
        table: {
          headers: ['Action', 'Windows', 'Mac', 'Quick Tip'],
          rows: SHORTCUTS_CATALOG.filter((s) => s.category === 'Formatting').map((s) => [
            s.action,
            s.win,
            s.mac,
            s.tip,
          ]),
        },
      },
      {
        id: 'shortcuts-formula-table',
        title: '4. Formulas, Tables & Workbook + Shortcut Quiz',
        summary: 'คีย์ลัด AutoSum, ล็อก $A$1, สร้าง Excel Table, เปิด/ปิด Filter และทดสอบความแม่นคีย์ลัดใน Interactive Quiz',
        interactiveId: 'shortcut-quiz',
        keyPoints: [
          'Toggle $ Reference: F4 (Win) / Cmd+T (Mac) เพื่อล็อก $A$1 ในสูตร',
          'AutoSum: Alt+= (Win) / Cmd+Shift+T (Mac)',
          'Create Table: Ctrl+T (Win) / Cmd+T (Mac) และเปิด Total Row ด้วย Ctrl+Shift+T (Win) / Control+Shift+T (Mac)',
        ],
        table: {
          headers: ['Action', 'Windows', 'Mac', 'Quick Tip'],
          rows: SHORTCUTS_CATALOG.filter(
            (s) =>
              s.category === 'Formulas & Calculation' ||
              s.category === 'Tables, Filter & Workbook'
          ).map((s) => [s.action, s.win, s.mac, s.tip]),
        },
        practiceExercise: {
          title: 'Workflow 10 วินาที: สร้าง Table + Total Row + Quick Chart',
          sampleHeaders: ['Month', 'Region', 'Sales'],
          sampleRows: [
            ['Jan', 'North', '45,000'],
            ['Feb', 'South', '38,000'],
          ],
          steps: [
            'คลิกในตารางแล้วกด Ctrl+T (Win) / Cmd+T (Mac) > Enter เพื่อสร้าง Excel Table',
            'กด Ctrl+Shift+T (Win) / Control+Shift+T (Mac) เพื่อเปิด Total Row ท้ายตาราง',
            'กด Alt+F1 (Win) / Fn+Option+F1 (Mac) เพื่อเสก Column Chart ขึ้นมาบนชีตทันที',
          ],
        },
      },
    ],
  },
  {
    id: 'formulas',
    number: '03',
    title: 'Core Formulas & Excel 365 Functions',
    shortTitle: 'Formulas',
    subtitle: 'การอ้างอิง $A$1, SUMIFS, IF/IFS, XLOOKUP, Text/Date และ Dynamic Arrays (FILTER/UNIQUE/SORT)',
    badge: 'Core Logic',
    estimatedMinutes: 25,
    keyFormulaOrRule: '=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])',
    sections: [
      {
        id: 'formula-fundamentals',
        title: '1. Formula Fundamentals (= & PEMDAS)',
        summary:
          'ทุกสูตรใน Excel ต้องขึ้นต้นด้วยเครื่องหมาย = และคำนวณตามลำดับความสำคัญทางคณิตศาสตร์ (PEMDAS) จากซ้ายไปขวา',
        formulaHighlight: '=100+50*2 → 200 (คูณก่อนบวก)  |  =(100+50)*2 → 300 (ทำในวงเล็บก่อน)',
        keyPoints: [
          'ทุกสูตรต้องเริ่มด้วย = เสมอ เช่น =A1+B1',
          'ลำดับการคำนวณ: วงเล็บ ( ) → เปอร์เซ็นต์ % → ยกกำลัง ^ → คูณ/หาร * / → บวก/ลบ + - → เชื่อมข้อความ & → เปรียบเทียบ = <> > <',
          'ตัวเชื่อมข้อความใช้ & เช่น ="INV-" & A2 และเปรียบเทียบที่ไม่เท่ากันใช้ <>',
        ],
        table: {
          headers: ['ประเภท', 'สัญลักษณ์', 'ตัวอย่าง'],
          rows: [
            ['Arithmetic (คณิตศาสตร์)', '+  -  *  /  %  ^', '=500*(1+7%) หรือ =2^3'],
            ['Comparison (เปรียบเทียบ)', '=  <>  >  <  >=  <=', '=B2>=10000 (คืนค่า TRUE/FALSE)'],
            ['Text (เชื่อมข้อความ)', '&', '="รหัส: " & A2'],
            ['Reference (อ้างอิงช่วง)', ':  ,', '=SUM(A1:A5, C1:C5)'],
          ],
        },
      },
      {
        id: 'cell-referencing',
        title: '2. Cell Referencing (A1 vs $A$1)',
        summary:
          'การใส่เครื่องหมาย $ เพื่อล็อกคอลัมน์หรือแถวไม่ให้เลื่อนตามเมื่อคัดลอกสูตรไปยังเซลล์อื่น',
        formulaHighlight: 'A1 (ไม่ล็อก) → $A$1 (ล็อกทั้งคอลัมน์และแถว) → A$1 (ล็อกเฉพาะแถว) → $A1 (ล็อกเฉพาะคอลัมน์) | กด F4 (Win) / Cmd+T (Mac)',
        interactiveId: 'cell-ref',
        keyPoints: [
          'Relative (A1): เลื่อนตามตำแหน่งอัตโนมัติเมื่อลากสูตรลงหรือไปด้านข้าง',
          'Absolute ($A$1): ล็อกตายตัวทั้งคอลัมน์และแถว เหมาะกับค่าคงที่เช่น อัตรา VAT 7% ที่ช่อง $E$2',
          'Mixed ($A1 หรือ A$1): ล็อกแค่ฝั่งเดียว ใช้ทำตารางคำนวณ 2 มิติ (เช่น ตารางคูณหรือตารางราคา)',
          'ทางลัด: คลิกที่ชื่อเซลล์ใน Formula Bar แล้วกด F4 (Win) หรือ Cmd+T (Mac) เพื่อวนลูปใส่ $',
        ],
        practiceExercise: {
          title: 'คำนวณราคารวม VAT 7% ด้วย $E$2',
          sampleHeaders: ['A (สินค้า)', 'B (ราคาก่อน VAT)', 'C (สูตรรวม VAT)', 'E (อัตรา VAT)'],
          sampleRows: [
            ['Mouse', '500', '=B2*(1+$E$2)', '0.07'],
            ['Keyboard', '1,200', '=B3*(1+$E$2)', ''],
          ],
          steps: [
            'ที่ C2 พิมพ์ =B2*(1+E2) แล้วคลิกตรงคำว่า E2 ใน Formula Bar',
            'กด F4 (Win) หรือ Cmd+T (Mac) 1 ครั้ง ให้เปลี่ยนเป็น $E$2',
            'กด Enter แล้วลากสูตรจาก C2 ลงมา C3 — B2 จะเลื่อนเป็น B3 แต่ $E$2 จะถูกล็อกไว้ที่เดิม',
          ],
        },
      },
      {
        id: 'common-errors',
        title: '3. Common Formula Errors',
        summary:
          'รู้จักสาเหตุและวิธีแก้ Error หลักทั้ง 6 ตัวที่เจอบ่อยที่สุดเวลาเขียนสูตรใน Excel',
        keyPoints: [
          '#DIV/0! และ #N/A แก้ให้สวยงามได้ด้วย =IFERROR(สูตร, ค่าสำรอง)',
          '#VALUE! มักเกิดจากการเอาข้อความมา + / - ตรงๆ ให้ใช้ SUM() แทนเพราะข้ามข้อความให้',
          '#SPILL! เกิดใน Excel 365 เมื่อสูตร Dynamic Array ถูกค่าอื่นขวางทาง หรือถูกวางไว้ใน Excel Table',
        ],
        table: {
          headers: ['Error', 'สาเหตุหลัก', 'วิธีแก้ไข'],
          rows: [
            ['#DIV/0!', 'หารด้วย 0 หรือเซลล์ว่าง', 'ครอบด้วย =IFERROR(A2/B2, 0)'],
            ['#VALUE!', 'นำข้อความมา + / - ตรงๆ', 'ใช้ SUM() แทน + หรือใช้ TRIM() ล้างเว้นวรรค'],
            ['#NAME?', 'สะกดชื่อฟังก์ชันผิด / ลืม "..."', 'แก้ตัวสะกดและใส่ "..." ครอบข้อความ'],
            ['#REF!', 'ลบแถว/คอลัมน์ที่สูตรอ้างถึง', 'กด Ctrl+Z / Cmd+Z ทันที หรือแก้ตำแหน่งอ้างอิงใหม่'],
            ['#N/A', 'ไม่พบค่าที่ค้นหา (XLOOKUP/VLOOKUP)', 'เช็ก Text vs Number หรือใส่ if_not_found ใน XLOOKUP'],
            ['#SPILL!', 'มีค่าขวางทาง Dynamic Array หรือสูตรอยู่ใน Table', 'ลบสิ่งขวางออก หรือย้ายสูตรออกนอก Excel Table'],
            ['#CALC!', 'Dynamic Array คืนค่าว่าง (เช่น FILTER ไม่เจอ) หรือ LAMBDA ผิดรูป', 'ใส่ค่าสำรองใน argument สุดท้ายของ FILTER'],
            ['#NUM!', 'ค่าตัวเลขผิดหลักคณิตศาสตร์ หรือใหญ่/เล็กเกินขีดจำกัด', 'ตรวจค่าติดลบใน SQRT หรือปรับช่วงตัวเลขต้นทาง'],
          ],
        },
      },
      {
        id: 'aggregation-logic',
        title: '4. Aggregation & Logic (SUMIFS, IF/IFS)',
        summary: 'ใช้ SUMIFS / COUNTIFS / AVERAGEIFS เป็นมาตรฐานหลักแทนตัวเอกพจน์ และใช้ IFS แทน IF ซ้อนหลายชั้น',
        formulaHighlight: '=SUMIFS(sum_range, criteria_range1, criteria1, ...) — ช่วงตัวเลขอยู่หน้าสุดเสมอ!',
        keyPoints: [
          'COUNT นับเฉพาะตัวเลข (รวมวันที่) | COUNTA นับทุกช่องที่ไม่ว่าง | COUNTBLANK นับช่องว่าง',
          'IFS(cond1, val1, ..., TRUE, "Default"): ปิดท้ายด้วย TRUE เสมอเพื่อกัน #N/A',
          'IFERROR(สูตร, ค่าสำรอง): ช่วยให้รายงานไม่มี Error กวนตา',
        ],
        table: {
          headers: ['Function', 'Syntax', 'ตัวอย่างการใช้งาน'],
          rows: FORMULAS_CATALOG.slice(0, 4).map((f) => [f.name, f.syntax, `${f.example} → ${f.result}`]),
        },
      },
      {
        id: 'xlookup-vlookup',
        title: '5. Modern Lookup (XLOOKUP vs VLOOKUP)',
        summary:
          'XLOOKUP คือมาตรฐานใหม่ใน Microsoft 365 ที่ค้นหาได้ทั้งซ้าย-ขวา เป็น Exact Match อัตโนมัติ และไม่พังเมื่อแทรกคอลัมน์',
        formulaHighlight: '=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])',
        interactiveId: 'xlookup-sandbox',
        keyPoints: [
          'XLOOKUP ค้นหาฝั่งซ้ายของคอลัมน์คีย์ได้ (สิ่งที่ VLOOKUP ทำไม่ได้) และใส่ข้อความเมื่อหาไม่เจอในตัวได้เลย',
          'search_mode = -1 ใน XLOOKUP ใช้ค้นย้อนกลับจากล่างขึ้นบน (เช่น ดึงราคาล่าสุด)',
          'หากต้องอ่านไฟล์เก่าที่ใช้ VLOOKUP ให้สังเกตตัวที่ 4 ต้องเป็น FALSE (หรือ 0) เพื่อบังคับ Exact Match เสมอ',
        ],
        practiceExercise: {
          title: 'XLOOKUP ดึงชื่อพนักงาน (Left Lookup)',
          sampleHeaders: ['A (Name)', 'B (EmpID)', 'C (Dept)'],
          sampleRows: [
            ['Somchai', 'E001', 'Sales'],
            ['Suda', 'E002', 'Finance'],
            ['Niran', 'E003', 'IT'],
          ],
          steps: [
            'พิมพ์รหัส E002 ลงในช่อง F2',
            'ดึงชื่อพนักงาน (อยู่ซ้ายของ EmpID): =XLOOKUP(F2, $B$2:$B$4, $A$2:$A$4, "ไม่พบรหัส")',
            'ผลลัพธ์จะได้ Suda โดยไม่ต้องสลับคอลัมน์และไม่ต้องนับเลขคอลัมน์',
          ],
        },
      },
      {
        id: 'dynamic-arrays',
        title: '6. Dynamic Arrays (FILTER, UNIQUE, SORT)',
        summary:
          'สูตรยุคใหม่ใน Microsoft 365 ที่เทผลลัพธ์ (Spill) ออกมาเป็นตารางอัตโนมัติทันทีที่กด Enter',
        formulaHighlight: '=SORT(FILTER(A2:C5, (B2:B5="North")*(C2:C5>20000), "No Match"), 3, -1)',
        keyPoints: [
          'UNIQUE(range) ดึงรายชื่อไม่ซ้ำอัตโนมัติ — มักใช้คู่กับ SORT(UNIQUE(...)) เพื่อทำ Dropdown',
          'FILTER(array, include, [if_empty]) ใช้ * แทนเงื่อนไข AND และ + แทนเงื่อนไข OR',
          'ห้ามวางสูตร Dynamic Array ไว้ภายใน Excel Table (Ctrl+T) เพราะจะเกิด #SPILL!',
        ],
        practiceExercise: {
          title: 'กรองและเรียงข้อมูลอัตโนมัติด้วย SORT + FILTER',
          sampleHeaders: ['A (Customer)', 'B (Region)', 'C (Amount)'],
          sampleRows: [
            ['Alpha Co', 'North', '25,000'],
            ['Beta Ltd', 'South', '8,000'],
            ['Gamma Inc', 'North', '42,000'],
          ],
          steps: [
            'ดึงรายชื่อลูกค้าไม่ซ้ำเรียง A-Z: =SORT(UNIQUE(A2:A4))',
            'กรองเฉพาะภาค North ที่ยอด > 20,000 และเรียงยอดมากไปน้อย: =SORT(FILTER(A2:C4, (B2:B4="North")*(C2:C4>20000), "None"), 3, -1)',
          ],
        },
      },
      {
        id: 'text-date-functions',
        title: '7. Essential Text & Date Functions',
        summary:
          'จัดการข้อความที่สกปรก (เว้นวรรคเกิน, ตัดรหัส SKU) และคำนวณวันที่/อายุงานอย่างแม่นยำ',
        formulaHighlight: '=PROPER(TRIM(A2))  |  =TEXTJOIN(" | ", TRUE, A2:C2)  |  =DATEDIF(C2, TODAY(), "Y")',
        keyPoints: [
          'TRIM() ลบเว้นวรรคส่วนเกินหัว-ท้ายและกลางคำ | PROPER() ทำตัวพิมพ์ใหญ่เฉพาะตัวแรกของคำ',
          'TEXTJOIN(delimiter, TRUE, range) เชื่อมข้อความพร้อมตัวคั่นและข้ามช่องว่างให้อัตโนมัติ',
          'LEFT / MID / RIGHT ใช้ตัดรหัสสินค้า เช่น =MID("TH-2026-045", 4, 4) → "2026"',
          'TODAY() คืนวันที่ปัจจุบันอัตโนมัติ; นับจำนวนวันใช้ =TODAY() - StartDate (เลี่ยง DATEDIF unit "MD" ตามคำแนะนำ Microsoft)',
        ],
        table: {
          headers: ['Function', 'Syntax', 'ตัวอย่างผลลัพธ์'],
          rows: [
            ['TRIM & PROPER', '=PROPER(TRIM(A2))', '"  somchai  jaidee " → "Somchai Jaidee"'],
            ['TEXTJOIN', '=TEXTJOIN(", ", TRUE, A2:C2)', 'เชื่อมข้อความโดยข้ามเซลล์ว่าง'],
            ['LEFT / MID / RIGHT', '=MID("TH-2026-045", 4, 4)', '"2026"'],
            ['TODAY / YEAR / MONTH', '=YEAR(TODAY())', '2026'],
            ['DATEDIF', '=DATEDIF(Start, TODAY(), "Y")', 'จำนวนปีเต็ม (อายุงาน)'],
          ],
        },
      },
      {
        id: 'workplace-power-formulas',
        title: '8. Workplace Power Formulas (SUBTOTAL, SUMPRODUCT, TEXTSPLIT, EOMONTH, LET)',
        summary:
          'สูตรระดับทำงานจริงที่ช่วยแก้โจทย์รายงาน Filter, ต้นทุนถ่วงน้ำหนัก, วันทำงาน และแยกข้อความแบบ Dynamic',
        formulaHighlight: '=SUBTOTAL(109, B2:B100)  |  =SUMPRODUCT(Qty, Price)  |  =NETWORKDAYS(Start, End, Holidays)',
        keyPoints: [
          'SUBTOTAL(109, range) และ AGGREGATE(9, 7, range): รวมผลเฉพาะแถวที่มองเห็นหลัง Filter (AGGREGATE ข้าม Error ได้ด้วย)',
          'SUMPRODUCT(range1, range2): คูณทีละคู่แล้วบวกรวมทันที ไม่ต้องสร้างคอลัมน์ช่วย (Helper Column)',
          'TEXTSPLIT / TEXTBEFORE / TEXTAFTER (Excel 365): แยกข้อความด้วยตัวคั่นแบบ Dynamic อัปเดตอัตโนมัติ',
          'EOMONTH(date, 0) หาวันสิ้นเดือน | NETWORKDAYS(start, end, holidays) นับจำนวนวันทำงานจริงตัดเสาร์-อาทิตย์',
          'LET(name, calc, formula): ตั้งชื่อตัวแปรในสูตรยาวเพื่อให้อ่านง่ายและคำนวณเร็วขึ้น',
        ],
        table: {
          headers: ['Function', 'Syntax', 'โจทย์งานจริง'],
          rows: [
            ['SUBTOTAL', '=SUBTOTAL(109, G2:G100)', 'หายอดรวมเฉพาะแถวที่ผ่าน Filter'],
            ['SUMPRODUCT', '=SUMPRODUCT(E2:E9, F2:F9)', 'หายอดขายรวมจาก Qty x Price โดยไม่ต้องเพิ่มคอลัมน์'],
            ['INDEX + XMATCH', '=INDEX(A2:D10, XMATCH(id, A2:A10), 3)', 'ดึงค่าแบบ 2 มิติ (แถว + คอลัมน์)'],
            ['TEXT & TEXTBEFORE', '=TEXTBEFORE("TH-2026-045", "-")', 'ดึงคำก่อนตัวคั่น → "TH"'],
            ['EOMONTH / NETWORKDAYS', '=NETWORKDAYS(A2, EOMONTH(A2,0))', 'นับวันทำงานที่เหลือจนถึงสิ้นเดือน'],
            ['VSTACK / TAKE', '=TAKE(VSTACK(Jan!A2:D10, Feb!A2:D10), 5)', 'รวมตารางหลายชีตแล้วดึง Top 5 แถว'],
            ['LET', '=LET(net, B2*C2, IF(net>50000, net*0.95, net))', 'ลดการเขียนสูตรคำนวณซ้ำใน IF'],
          ],
        },
      },
      {
        id: 'logical-and-or',
        title: '9. Logical Operators (AND, OR, NOT) & Nesting',
        summary:
          'ใช้ AND, OR และ NOT ร่วมกับ IF เพื่อตรวจสอบหลายเงื่อนไขพร้อมกัน (เช่น ยอดขายถึงเป้า "และ" จ่ายเงินแล้ว)',
        formulaHighlight: '=IF(AND(B2>=50000, C2="Paid"), "Approve", "Hold")  |  =IF(OR(A2="VIP", B2>100000), "Priority", "Normal")',
        keyPoints: [
          'AND(cond1, cond2, ...): คืนค่า TRUE เมื่อ "ทุกเงื่อนไข" เป็นจริงทั้งหมด',
          'OR(cond1, cond2, ...): คืนค่า TRUE เมื่อมี "อย่างน้อย 1 เงื่อนไข" เป็นจริง',
          'NOT(cond): กลับค่าความจริง TRUE ↔ FALSE (เช่น =NOT(ISBLANK(A2)))',
          'ข้อควรจำ: ใน Excel เขียน A1="North" OR A1="South" ตรงๆ ไม่ได้ ต้องใช้ OR(A1="North", A1="South")',
        ],
        practiceExercise: {
          title: 'อนุมัติโบนัสด้วย IF + AND + OR',
          sampleHeaders: ['A (Tier)', 'B (Sales)', 'C (Status)', 'D (Bonus)'],
          sampleRows: [
            ['Gold', '60,000', 'Paid', '=IF(AND(B2>=50000,C2="Paid"),"Yes","No")'],
            ['VIP', '10,000', 'Pending', '=IF(OR(A3="VIP",B3>=80000),"Priority","Std")'],
          ],
          steps: [
            'ที่ D2 ทดลองเช็ก 2 เงื่อนไขพร้อมกัน: =IF(AND(B2>=50000, C2="Paid"), "Yes", "No")',
            'ที่ D3 ทดลองเช็กเงื่อนไขใดเงื่อนไขหนึ่ง: =IF(OR(A3="VIP", B3>=80000), "Priority", "Std")',
          ],
        },
      },
      {
        id: 'rounding-functions',
        title: '10. Rounding Functions (ROUND, ROUNDUP, ROUNDDOWN, MROUND)',
        summary:
          'ปัดเศษ "ค่าจริงในเซลล์" เพื่อแก้ปัญหาคลาสสิกในงานบัญชีและใบเสนอราคาที่ยอดรวมบนหน้าจอไม่ตรงกับผลบวกจริง',
        formulaHighlight: '=ROUND(125.678, 2) → 125.68  |  =MROUND(143, 5) → 145',
        keyPoints: [
          'การกดปุ่ม Decrease Decimal บนแท็บ Home เปลี่ยนแค่การมองเห็น (ค่าทศนิยมยังอยู่ครบ) — ต้องใช้ ROUND() เพื่อปัดค่าจริง',
          'ROUND(num, digits): ปัดตามหลักคณิตศาสตร์ (5 ปัดขึ้น); ใส่ digits = 2 คือทศนิยม 2 ตำแหน่ง, 0 คือจำนวนเต็ม, -2 คือปัดหลักร้อย',
          'ROUNDUP / ROUNDDOWN: บังคับปัดขึ้นหรือปัดลงเสมอ (เช่น คำนวณค่าจอดรถ/ค่าส่งที่เศษนาทีปัดเป็นชั่วโมงเต็ม)',
          'MROUND(num, multiple): ปัดให้ลงตัวกับพหุคูณที่กำหนด เช่น ปัดราคาลงท้ายด้วย 5 หรือ 10 บาท (=MROUND(B2, 5))',
        ],
        practiceExercise: {
          title: 'ปัดเศษ VAT 7% ให้ยอดรวมใบเสนอราคาตรงเป๊ะ',
          sampleHeaders: ['Item', 'Subtotal', 'VAT 7% (ไม่ปัด)', 'VAT 7% (ROUND 2 ตำแหน่ง)'],
          sampleRows: [
            ['Service A', '1,234.50', '=B2*0.07 (86.415)', '=ROUND(B2*0.07, 2) → 86.42'],
          ],
          steps: [
            'สังเกตว่า 1,234.50 * 7% = 86.415 ซึ่งถ้าไม่ปัดจริง ยอดรวมหลายบรรทัดอาจคลาดเคลื่อน 0.01 บาท',
            'ใช้ =ROUND(B2*0.07, 2) เพื่อให้ค่าจริงในเซลล์เป็น 86.42 ตรงกับที่แสดงในใบกำกับภาษี',
          ],
        },
      },
      {
        id: 'cross-sheet-wildcards',
        title: '11. Cross-Sheet, 3D References & Wildcards (*, ?, ~)',
        summary:
          'เขียนสูตรอ้างอิงข้ามชีต รวมยอดจากหลายชีตด้วย 3D Reference และใช้ Wildcard ค้นหาคำบางส่วนใน SUMIFS / XLOOKUP',
        formulaHighlight: "='01_Sales'!$G$2  |  =SUM(Jan:Dec!B2)  |  =SUMIFS(C2:C10, B2:B10, \"*Laptop*\")",
        keyPoints: [
          "Cross-Sheet Syntax: ชื่อชีตที่มีเว้นวรรคหรืออักขระพิเศษต้องครอบด้วยเครื่องหมาย ' ' เช่น ='Sales Q1'!B2",
          '3D Reference (=SUM(Jan:Dec!B2)): รวมค่าตำแหน่ง B2 จากทุกชีตที่เรียงต่อเนื่องตั้งแต่ Jan ถึง Dec ในสูตรเดียว (ต้องมีโครงสร้างชีตเหมือนกัน)',
          'Wildcards: * แทนข้อความยาวกี่ตัวก็ได้ (เช่น "Laptop*"), ? แทน 1 ตัวอักษร (เช่น "A?1"), และ ~ ใช้หนีอักขระเมื่อต้องการหาเครื่องหมาย * หรือ ? จริงๆ',
          'การใช้ Wildcard ใน XLOOKUP: ต้องตั้ง match_mode (ตัวที่ 5) เป็น 2 เช่น =XLOOKUP("*Pro*", A2:A10, B2:B10, "Not found", 2)',
        ],
      },
      {
        id: 'formula-auditing',
        title: '12. Formula Auditing & Debugging (แกะสูตรไฟล์คนอื่น)',
        summary:
          'เครื่องมือในแท็บ Formulas > Formula Auditing สำหรับไล่หาต้นตอของ Error และตรวจสอบสูตรซับซ้อนทีละขั้น',
        formulaHighlight: 'Partial Evaluate: ลากคลุมส่วนของสูตรใน Formula Bar แล้วกด F9 (Win) / Fn+F9 (Mac) → กด Esc เพื่อยกเลิก',
        keyPoints: [
          'Trace Precedents / Dependents (Formulas > Formula Auditing): วาดลูกศรชี้ว่าเซลล์นี้รับค่ามาจากไหน (Precedents) หรือส่งค่าไปที่ไหนบ้าง (Dependents)',
          'Evaluate Formula (Windows): กด Step In เพื่อดู Excel คำนวณสูตรซ้อนทีละวงเล็บจากด้านในออกด้านนอก',
          'F9 Partial Evaluation: ลากคลุมเฉพาะส่วนใน Formula Bar เช่น B2:B5="North" แล้วกด F9 เพื่อดูค่า {TRUE;FALSE;...} ทันที (อย่าลืมกด Esc ออก เพื่อไม่ให้ค่าทับสูตร)',
          'Watch Window (Formulas > Watch Window): ปักหมุดดูค่าสรุปสำคัญ (เช่น Net Profit) ค้างไว้ขณะแก้ไขข้อมูลในอีกชีตหนึ่ง',
        ],
      },
    ],
  },
  {
    id: 'tables-data',
    number: '04',
    title: 'Tables (Ctrl+T), Sort/Filter & Validation',
    shortTitle: 'Tables & Data',
    subtitle: 'Excel Table, Structured References, Conditional Formatting และ Dynamic Dropdown List',
    badge: 'Data Hygiene',
    estimatedMinutes: 20,
    keyFormulaOrRule: 'Conditional Formatting Highlight Row: =$D2="Paid" (ล็อกคอลัมน์ $D, ปล่อยแถว 2 ไหลตาม)',
    sections: [
      {
        id: 'excel-table',
        title: '1. Excel Table (Ctrl+T / Cmd+T)',
        summary:
          'ยกระดับช่วงข้อมูลธรรมดาให้เป็นฐานข้อมูลอัจฉริยะ ขยายขอบเขตสูตร กราฟ และ PivotTable อัตโนมัติเมื่อเพิ่มแถวใหม่',
        formulaHighlight: '=[@Qty]*[@UnitPrice]  |  =SUM(tblOrders[Amount])',
        keyPoints: [
          'กด Ctrl+T (Win) / Cmd+T (Mac) เพื่อสร้าง Table (ต้องไม่มีแถวว่างคั่นหรือ Merged Cells ในหัวตาราง)',
          'Calculated Columns: พิมพ์สูตรแค่เซลล์เดียว สูตรจะไหลลงทุกแถวให้อัตโนมัติ',
          'Total Row (Ctrl+Shift+T / Control+Shift+T): สรุปผลท้ายตารางด้วย SUBTOTAL ซึ่งคำนวณเฉพาะแถวที่ผ่าน Filter',
        ],
      },
      {
        id: 'sort-filter',
        title: '2. Multi-level Sort & AutoFilter',
        summary: 'เรียงลำดับข้อมูลหลายชั้นและกรองเฉพาะข้อมูลที่ต้องการดูอย่างรวดเร็ว',
        keyPoints: [
          'Multi-level Sort (Data > Sort): เรียงหลายชั้น เช่น Department (A-Z) แล้วตามด้วย Sales (มากไปน้อย)',
          'AutoFilter (Ctrl+Shift+L / Cmd+Shift+F): กรองตามข้อความ, ตัวเลข, Dynamic Date (This Month/YTD) หรือสีเซลล์',
        ],
      },
      {
        id: 'data-cleaning',
        title: '3. Data Cleaning (Remove Duplicates, Text to Columns & Text-to-Number)',
        summary: 'ล้างแถวซ้ำถาวร แยกคอลัมน์ แก้ตัวเลขที่ติด Text และแก้ปัญหาวันที่สลับวัน/เดือน',
        formulaHighlight: '=VALUE(TRIM(SUBSTITUTE(A2, ",", "")))  |  =CLEAN(A2)',
        keyPoints: [
          'Remove Duplicates (Data > Remove Duplicates): ลบแถวซ้ำถาวรโดยเลือกคอลัมน์คีย์หลัก (เช่น OrderID)',
          'Text to Columns (Data > Text to Columns): แยกข้อความด้วยตัวคั่น (Comma/Space) หรือใช้แก้ "วันที่สลับ DD/MM กับ MM/DD" ในขั้นตอนที่ 3 (เลือก Date: DMY)',
          'แก้ตัวเลขที่เก็บเป็น Text (ชิดซ้าย / มีสามเหลี่ยมเขียว): ใช้ฟังก์ชัน =VALUE(A2), คูณด้วย 1 (=A2*1) หรือคลุมคอลัมน์แล้วกด Convert to Number',
          'CLEAN() & SUBSTITUTE(): CLEAN() ลบอักขระขึ้นบรรทัด/อักขระซ่อนจากการก๊อปเว็บ ส่วน SUBSTITUTE() แทนที่คำหรือสัญลักษณ์เฉพาะจุด',
        ],
        practiceExercise: {
          title: 'กู้คืนข้อมูลตัวเลขและวันที่ที่ Export มาผิดรูปแบบ',
          sampleHeaders: ['A (Raw Amount)', 'B (Clean Number)', 'C (Raw Date DMY)'],
          sampleRows: [
            ['" 15,000 "', '=VALUE(TRIM(SUBSTITUTE(A2,",","")))', '25/01/2026'],
            ['"8,500 THB"', '=VALUE(SUBSTITUTE(A3," THB",""))', '05/02/2026'],
          ],
          steps: [
            'ที่ B2 ใช้ SUBSTITUTE ลบจุลภาคและ TRIM ลบเว้นวรรค แล้วครอบด้วย VALUE() เพื่อให้กลับมาคำนวณ SUM() ได้',
            'ที่คอลัมน์ C หาก Excel อ่าน 05/02/2026 เป็น May 2 ให้คลุมคอลัมน์ > Data > Text to Columns > Next > Next > เลือก Date: DMY > Finish',
          ],
        },
      },
      {
        id: 'conditional-formatting',
        title: '4. Conditional Formatting (พร้อม Interactive Lab)',
        summary: 'เปลี่ยนสีเซลล์ แสดง Data Bars หรือไฮไลต์ทั้งแถวอัตโนมัติตามเงื่อนไขของข้อมูล',
        formulaHighlight: 'Highlight ทั้งแถว: คลุม A2:F50 > New Rule > Formula: =$D2="Paid"',
        interactiveId: 'conditional-format-lab',
        keyPoints: [
          'Built-in Rules: Highlight Cells, Top/Bottom, Data Bars, Color Scales, Icon Sets',
          'Custom Formula (Mac เลือก Style: Classic): ต้องล็อก $ เฉพาะหน้าคอลัมน์เงื่อนไข เช่น =$D2="Paid"',
          'ระวัง: ถ้าล็อกผิดเป็น =$D$2 ทุกแถวจะไปเช็กแค่ช่อง D2 ช่องเดียว (ลองทดสอบใน Lab ด้านล่าง)',
        ],
      },
      {
        id: 'data-validation',
        title: '5. Data Validation & Dynamic Dropdown',
        summary: 'ควบคุมการกรอกข้อมูลไม่ให้ผิดพลาดและสร้าง Dropdown List ที่อัปเดตรายการใหม่เองได้',
        formulaHighlight: 'Dynamic Dropdown: พิมพ์ =SORT(UNIQUE(tblOrders[Category])) ที่ J2 → ใส่ Source: =$J$2#',
        keyPoints: [
          'Settings > Allow: เลือก List (Dropdown), Whole number, Decimal หรือ Date',
          'Error Alert: เลือก Stop (ห้ามกรอกผิดเด็ดขาด), Warning (เตือนแต่ฝืนบันทึกได้) หรือ Information',
          'ห้ามพิมพ์ =UNIQUE(...) ลงในช่อง Source ตรงๆ ต้องวางสูตรในชีตก่อนแล้วอ้างอิงด้วย Spill Operator (#) เช่น =$J$2#',
        ],
        practiceExercise: {
          title: 'Table + Row Highlight + Dynamic Dropdown',
          sampleHeaders: ['OrderID', 'Customer', 'Status', 'Category', 'Amount'],
          sampleRows: [
            ['ORD-001', 'Somchai, K.', 'Paid', 'Electronics', '15,000'],
            ['ORD-002', 'Suda, M.', 'Pending', 'Furniture', '8,500'],
          ],
          steps: [
            'กด Ctrl+T (Win) / Cmd+T (Mac) ตั้งชื่อ Table ว่า tblOrders แล้วเปิด Total Row (Ctrl+Shift+T)',
            'คลุมแถวข้อมูล A2:E3 > Conditional Formatting > New Rule > Formula: =$C2="Paid" > เลือกสีเขียวอ่อน',
            'ที่ J2 พิมพ์ =SORT(UNIQUE(tblOrders[Category])) แล้วคลุมคอลัมน์ Category > Data Validation > List > Source: =$J$2#',
          ],
        },
      },
      {
        id: 'dependent-dropdown-grouping',
        title: '6. Dependent Dropdown & Row/Column Grouping (Outline)',
        summary: 'สร้าง Dropdown 2 ชั้นที่ตัวเลือกเปลี่ยนตามหมวดหมู่แรก และจัดกลุ่มพับ/กางแถวในรายงานด้วย Data > Group',
        formulaHighlight: 'Dependent List (365): ที่ Z2 พิมพ์ =FILTER(SubCat, MainCat=A2) → Validation Source: =$Z$2#',
        keyPoints: [
          'Dependent Dropdown (วิธีคลาสสิก): ตั้ง Named Range ให้รายการย่อยตรงกับชื่อหมวดหมู่หลัก (เช่น Electronics) แล้วใส่ Source: =INDIRECT(A2)',
          'Dependent Dropdown (วิธี M365): ใช้สูตร =FILTER(...) สร้างรายการย่อยบนชีตช่วย แล้วอ้างอิงด้วย Spill (#) เพื่อรองรับชื่อที่มีเว้นวรรคได้',
          'Row / Column Grouping (Data > Group): คลุมแถวรายละเอียดแล้วกด Group เพื่อสร้างปุ่ม + / - พับซ่อนรายละเอียด (ดีกว่าการ Hide ปกติ)',
        ],
      },
    ],
  },
  {
    id: 'charts-pivot',
    number: '05',
    title: 'Charts, PivotTables & Slicers',
    shortTitle: 'Charts & Pivot',
    subtitle: 'เลือกกราฟให้ถูกงาน, PivotTable 4 Areas, Show Values As, Slicers/Timeline และ Mini-Dashboard',
    badge: 'Analytics',
    estimatedMinutes: 25,
    keyFormulaOrRule: 'Clean Source Rule: 1 Header Row + No Blank Rows/Cols + No Merged Cells + ทำเป็น Excel Table (Ctrl+T) เสมอ',
    sections: [
      {
        id: 'charts-guide',
        title: '1. Which Chart to Use & Formatting Best Practices',
        summary: 'เลือกประเภทกราฟให้ตรงกับสารที่ต้องการสื่อ และลดความรก (Declutter) ให้กราฟอ่านง่ายระดับผู้บริหาร',
        keyPoints: [
          'Column/Bar Chart: เปรียบเทียบหมวดหมู่หรืออันดับ (เรียงจากมากไปน้อย, แกน Y เริ่มจาก 0)',
          'Line Chart: แนวโน้มต่อเนื่องตามเวลา (ไม่ควรเกิน 3–5 เส้น)',
          'Pie / Doughnut: สัดส่วนรวม 100% — จำกัดไม่เกิน 5–6 ชิ้น ถ้าเกินให้ใช้ Bar Chart แทน',
          'Combo Chart + Secondary Axis: แสดง 2 หน่วยต่างสเกลในกราฟเดียว (เช่น ยอดขายบาท + % กำไร)',
          'Sparklines (Insert > Sparklines): กราฟจิ๋วในเซลล์เดียวดูเทรนด์รายแถว',
        ],
        table: {
          headers: ['Chart Type', 'Use Case', 'Best Practice'],
          rows: [
            ['Column / Bar', 'เปรียบเทียบหมวดหมู่ / Ranking', 'แกน Y เริ่มที่ 0; Bar แนวนอนเหมาะกับชื่อยาว'],
            ['Line Chart', 'Trend over time (รายวัน/เดือน/ปี)', 'ไม่เกิน 3–5 เส้นต่อกราฟ'],
            ['Pie / Doughnut', 'Parts of a whole (รวม 100%)', 'ไม่เกิน 5–6 Slices และใช้เฉพาะค่าบวก'],
            ['Combo Chart', '2 สเกลต่างกัน (บาท vs %)', 'เปิด Secondary Axis ให้เส้น %'],
          ],
        },
      },
      {
        id: 'pivottable-core',
        title: '2. PivotTables: 4 Areas, Value Field Settings & Grouping',
        summary: 'สรุปข้อมูลหลักหมื่นแถวในไม่กี่วินาทีโดยไม่ต้องเขียนสูตรซับซ้อน',
        keyPoints: [
          '4 Areas: Rows (หัวข้อแนวนอน), Columns (หัวข้อไขว้แนวตั้ง), Values (ตัวเลขที่คำนวณ), Filters (ตัวกรองบนสุด)',
          'Number Format ใน Pivot: คลิกขวาที่ค่า > Value Field Settings > Number Format (อย่าจัดจากแท็บ Home เพราะจะหายเมื่อ Refresh)',
          'Show Values As: คำนวณ % of Grand Total, % of Column Total หรือ Running Total ได้ทันที',
          'Grouping: คลิกขวาที่วันที่ > Group เพื่อรวมเป็น Years / Quarters / Months',
          'Refresh: Windows กด Alt+F5 (หรือ M365 มี Auto Refresh ใน PivotTable Analyze)',
        ],
      },
      {
        id: 'slicers-dashboard',
        title: '3. Slicers, Timeline & Report Connections (Mini-Dashboard)',
        summary: 'สร้างปุ่มกรองแบบ Interactive ที่ควบคุมหลาย PivotTable และ PivotChart พร้อมกันในหน้าเดียว',
        interactiveId: 'pivot-chart-sim',
        keyPoints: [
          'Insert Slicer (PivotTable Analyze > Insert Slicer): ปุ่มกดกรองสำหรับหมวดหมู่ (Region, Category)',
          'Insert Timeline (รองรับทั้ง Win & Mac M365): แถบเลื่อนกรองช่วงเวลา Years/Quarters/Months/Days',
          'Report Connections: คลิก Slicer/Timeline > Report Connections > ติ๊กเลือกทุก PivotTable ที่มาจากแหล่งข้อมูลเดียวกัน',
        ],
        practiceExercise: {
          title: 'PivotTable + PivotChart + Slicer Dashboard',
          sampleHeaders: ['OrderDate', 'Region', 'Category', 'Sales'],
          sampleRows: [
            ['2026-01-05', 'North', 'Laptop', '45,000'],
            ['2026-02-12', 'South', 'Mouse', '3,200'],
            ['2026-02-20', 'North', 'Laptop', '60,000'],
          ],
          steps: [
            'แปลงตารางข้อมูลเป็น Excel Table (Ctrl+T / Cmd+T) ชื่อ SalesData',
            'Insert > PivotTable วางใน New Worksheet ชื่อ Dashboard (ลาก Region ลง Rows, Sales ลง Values)',
            'สร้าง PivotTable ที่ 2 บนชีตเดียวกัน (OrderDate ลง Rows แล้ว Group เป็น Months, Sales ลง Values)',
            'Insert > PivotChart ให้ทั้ง 2 ตาราง, เพิ่ม Slicer (Category) และ Timeline (OrderDate)',
            'คลิก Slicer > แท็บ Slicer > Report Connections > ติ๊กเชื่อมทั้ง PivotTable1 และ PivotTable2',
          ],
        },
      },
      {
        id: 'pivot-calculated-layout',
        title: '4. PivotTable Calculated Fields, Layout & GETPIVOTDATA',
        summary: 'สร้างสูตรอัตราส่วนใน PivotTable อย่างถูกต้อง ปรับรูปแบบตารางให้เป็น Tabular พร้อมใช้งานต่อ และจัดการ GETPIVOTDATA',
        formulaHighlight: 'Calculated Field: =Profit / Sales (คำนวณผลรวมก่อนแล้วค่อยหาร — ห้ามเอา % มาบวกกันตรงๆ)',
        keyPoints: [
          'Calculated Field (PivotTable Analyze > Fields, Items, & Sets > Calculated Field): ใช้สร้างสูตร % Margin หรือ Average Price ที่คำนวณจากยอดรวม (Sum of Profit / Sum of Sales) อย่างแม่นยำ',
          'Tabular Layout (Design > Report Layout > Show in Tabular Form): แยกหัวข้อแต่ละคอลัมน์ให้อ่านง่ายและเปิด Repeat All Item Labels เพื่อส่งออกเป็นตารางมาตรฐาน',
          'GETPIVOTDATA: เวลาอ้างอิงเซลล์ใน PivotTable จากด้านนอก Excel จะสร้าง =GETPIVOTDATA(...) ให้อัตโนมัติ (สามารถปิดได้ใน PivotTable Analyze > Options > Generate GetPivotData)',
        ],
      },
      {
        id: 'modern-charts-business',
        title: '5. Modern Business Charts (Waterfall, Scatter, Treemap, Funnel)',
        summary: 'เลือกใช้กราฟเฉพาะทางสำหรับงานวิเคราะห์ธุรกิจ งบการเงิน และการเปรียบเทียบความสัมพันธ์ของตัวแปร',
        keyPoints: [
          'Waterfall Chart: แสดงสะพานการเปลี่ยนแปลงจากยอดตั้งต้น → บวกเพิ่ม → หักลด → ยอดสุทธิ (เช่น งบกำไรขาดทุน หรือ Bridge ยอดขาย)',
          'Scatter Plot (XY): ดูความสัมพันธ์ (Correlation) ระหว่าง 2 ตัวเลข เช่น งบโฆษณา vs ยอดขาย',
          'Treemap: แสดงสัดส่วนแบบลำดับขั้น (Hierarchy) ด้วยพื้นที่สี่เหลี่ยม เหมาะกับหมวดหมู่ย่อยจำนวนมาก',
          'Funnel Chart: แสดงอัตราการคัดกรองเป็นลำดับขั้น (Conversion Funnel) เช่น Leads → Qualified → Closed Won',
        ],
        table: {
          headers: ['Modern Chart', 'เหมาะกับงานแบบไหน', 'เคล็ดลับ'],
          rows: [
            ['Waterfall', 'งบกำไรขาดทุน / Variance Bridge', 'คลิกขวาแท่งยอดรวมแล้วตั้งเป็น Set as Total'],
            ['Scatter (XY)', 'หา Correlation ระหว่าง 2 ตัวแปร', 'เพิ่ม Trendline + แสดงค่า R-squared'],
            ['Treemap', 'สัดส่วนหมวดหมู่ใหญ่ + ย่อยหลายชั้น', 'ใช้เมื่อ Pie Chart มีชิ้นส่วนเยอะเกินไป'],
            ['Funnel', 'Sales Pipeline / Marketing Conversion', 'เรียงลำดับจากขั้นบนสุดลงล่างสุดเสมอ'],
          ],
        },
      },
    ],
  },
  {
    id: 'power-query-365',
    number: '06',
    title: 'Power Query & Modern Excel 365',
    shortTitle: 'Power Query & 365',
    subtitle: 'ล้างและรวมข้อมูลอัตโนมัติด้วย Power Query (ETL), GROUPBY/PIVOTBY และสร้างสูตรเองด้วย LAMBDA',
    badge: 'Automation & 365',
    estimatedMinutes: 25,
    keyFormulaOrRule: 'Power Query Workflow: Connect (Get Data) → Transform (Unpivot/Clean) → Load → กด Refresh All ครั้งเดียวจบ',
    sections: [
      {
        id: 'power-query-etl',
        title: '1. Power Query (Get & Transform Data)',
        summary: 'เครื่องมือ ETL ในตัว Excel สำหรับดูดไฟล์ CSV/Excel ทั้งโฟลเดอร์ ล้างข้อมูลซ้ำซาก และรวมตารางแบบกด Refresh ครั้งเดียวจบ',
        keyPoints: [
          'Combine Folder (Data > Get Data > From File > From Folder): รวมไฟล์รายงานยอดขายรายเดือนหลายสิบไฟล์เข้าเป็นตารางเดียวอัตโนมัติ',
          'Unpivot Columns: แปลงตารางหัวคอลัมน์เป็นเดือน (Jan, Feb, Mar...) ให้กลายเป็นคอลัมน์แนวตั้ง (Month, Value) เพื่อนำไปทำ PivotTable ได้ทันที',
          'Merge vs Append: Append = ต่อแถวแนวตั้ง (เหมือน VSTACK), Merge = เชื่อมคอลัมน์จากตารางอื่นด้วย Key (เหมือน XLOOKUP)',
          'Applied Steps: ทุกขั้นตอนที่คลิกจะถูกบันทึกเป็น Script — เดือนหน้ามีไฟล์ใหม่มาวาง แค่กด Data > Refresh All (Ctrl+Alt+F5)',
        ],
        practiceExercise: {
          title: 'Unpivot ตารางยอดขายรายเดือนให้พร้อมทำ PivotTable',
          sampleHeaders: ['Product', 'Jan', 'Feb', 'Mar'],
          sampleRows: [
            ['Laptop', '45,000', '38,000', '60,000'],
            ['Monitor', '12,000', '28,000', '22,000'],
          ],
          steps: [
            'คลิกในตาราง > Data > From Table/Range เพื่อเปิด Power Query Editor',
            'คลิกเลือกคอลัมน์ Product > คลิกขวา > เลือก Unpivot Other Columns (จะได้คอลัมน์ Attribute และ Value)',
            'เปลี่ยนชื่อคอลัมน์เป็น Month และ Sales แล้วกด Home > Close & Load',
          ],
        },
      },
      {
        id: 'modern-365-aggregation',
        title: '2. Modern 365 Aggregation (GROUPBY, PIVOTBY, HSTACK, CHOOSECOLS)',
        summary: 'ฟังก์ชันยุคใหม่ล่าสุดใน Excel 365 ที่ทำหน้าที่เหมือน PivotTable แบบ Real-time โดยไม่ต้องกด Refresh',
        formulaHighlight: '=GROUPBY(A2:A50, C2:C50, SUM, 3, 0, -2)',
        keyPoints: [
          'GROUPBY(row_fields, values, function, [header], [total_depth], [sort_order]): สรุปตาราง 1 มิติพร้อม Grand Total และเรียงลำดับในสูตรเดียว',
          'PIVOTBY(row_fields, col_fields, values, function): สร้าง Cross-tab 2 มิติ (มีทั้ง Rows และ Columns) อัปเดตทันทีที่แก้ข้อมูลต้นทาง',
          'HSTACK / VSTACK: ต่อหลายช่วงข้อมูลในแนวนอนหรือแนวตั้งข้ามชีตได้ทันที',
          'CHOOSECOLS / CHOOSEROWS: ดึงเฉพาะคอลัมน์หรือแถวที่ต้องการ เช่น =CHOOSECOLS(A2:F100, 1, 3, 6)',
        ],
        practiceExercise: {
          title: 'สร้างรายงานสรุปยอดตาม Region ด้วยสูตร GROUPBY',
          sampleHeaders: ['A (Region)', 'B (Category)', 'C (Sales)'],
          sampleRows: [
            ['North', 'Laptop', '45,000'],
            ['South', 'Mouse', '12,000'],
            ['North', 'Monitor', '28,000'],
          ],
          steps: [
            'ที่เซลล์ว่าง พิมพ์ =GROUPBY(A1:A4, C1:C4, SUM, 3) (เลข 3 = มี Header และแสดงแถว Header ในผลลัพธ์)',
            'ลองแก้ตัวเลขในคอลัมน์ C แล้วสังเกตว่าตารางสรุปอัปเดตทันทีโดยไม่ต้องกด Refresh',
          ],
        },
      },
      {
        id: 'lambda-helper-functions',
        title: '3. Custom Functions (LAMBDA, MAP, SCAN, REDUCE)',
        summary: 'สร้างฟังก์ชันใหม่ไว้ใช้เองทั้ง Workbook โดยไม่ต้องเขียน VBA และใช้ Helper Functions วนลูปคำนวณบน Array',
        formulaHighlight: '=SCAN(0, B2:B6, LAMBDA(acc, x, acc+x))  ← สูตร Running Total แบบ Dynamic Spill',
        keyPoints: [
          'LAMBDA(param1, ..., calculation): นิยามสูตรเองแล้วนำไปบันทึกชื่อใน Name Manager (Ctrl+F3 / Cmd+F3) เพื่อเรียกใช้ซ้ำเหมือนฟังก์ชันมาตรฐาน เช่น =CALC_NET(B2)',
          'ทดสอบ LAMBDA ก่อนบันทึก: ใส่วงเล็บค่าทดสอบต่อท้ายสูตรทันที เช่น =LAMBDA(x, x*1.07)(100) → 107',
          'SCAN(initial_value, array, LAMBDA): คำนวณสะสมทีละแถว (เช่น ยอดขายสะสม Running Total) ออกมาเป็น Spill Array อัตโนมัติ',
          'MAP / REDUCE: MAP แปลงค่าทีละเซลล์ใน Array, ส่วน REDUCE ยุบทั้ง Array ให้เหลือค่าสรุปค่าเดียว',
        ],
      },
    ],
  },
  {
    id: 'modeling-ai',
    number: '07',
    title: 'Financial Modeling, Power Pivot & AI',
    shortTitle: 'Modeling & AI',
    subtitle: 'What-If Analysis, Power Pivot + DAX พื้นฐาน, สูตรการเงิน/สถิติ และระบบอัตโนมัติ (Office Scripts, Python, Copilot)',
    badge: 'Advanced Analytics',
    estimatedMinutes: 25,
    keyFormulaOrRule: 'Power Pivot Rule: แยก Fact Table (รายการขาย) และ Dimension Table (สินค้า/ลูกค้า) แล้วเชื่อม Relationship แบบ 1-to-Many',
    sections: [
      {
        id: 'what-if-analysis',
        title: '1. What-If Analysis (Goal Seek, Data Tables, Scenario Manager)',
        summary: 'จำลองสถานการณ์ทางธุรกิจ หาจุดคุ้มทุน และวิเคราะห์ความอ่อนไหว (Sensitivity Analysis) ที่ Data > What-If Analysis',
        keyPoints: [
          'Goal Seek: หาค่าตั้งต้นย้อนกลับเพื่อให้ได้ผลลัพธ์ที่ต้องการ เช่น ต้องขายกี่ชิ้น (By changing cell) ถึงจะได้กำไรสุทธิ 100,000 บาท (Set cell)',
          'Data Table (1-Way & 2-Way): สร้างตารางจำลองผลลัพธ์พร้อมกันหลายสมมติฐาน เช่น เปรียบเทียบกำไรเมื่อ "ราคาขาย" และ "ต้นทุน" เปลี่ยนพร้อมกัน',
          'Scenario Manager: บันทึกชุดสมมติฐานหลายแบบ (Best Case / Base Case / Worst Case) แล้วกดสลับดูหรือสร้าง Summary Report เปรียบเทียบ',
        ],
        practiceExercise: {
          title: 'หาจุดคุ้มทุน (Break-even) ด้วย Goal Seek',
          sampleHeaders: ['B1 (Price/Unit)', 'B2 (Units Sold)', 'B3 (Fixed Cost)', 'B4 (Profit = B1*B2-B3)'],
          sampleRows: [['500', '100', '80,000', '-30,000']],
          steps: [
            'ไปที่ Data > What-If Analysis > Goal Seek',
            'ตั้ง Set cell: B4, To value: 0, By changing cell: B2 แล้วกด OK',
            'Excel จะคำนวณย้อนกลับให้ทันทีว่าต้องขาย 160 ชิ้นจึงจะคุ้มทุน (Profit = 0)',
          ],
        },
      },
      {
        id: 'power-pivot-dax',
        title: '2. Power Pivot, Data Model & Basic DAX',
        summary: 'วิเคราะห์ข้อมูลหลักล้านแถวและเชื่อมหลายตารางเข้าด้วยกันใน Data Model โดยไม่ต้องทำ XLOOKUP ข้ามตารางให้ไฟล์อืด',
        formulaHighlight: 'DAX Measure: Total Sales := SUM(Sales[Amount])  |  North Sales := CALCULATE([Total Sales], Region[Name]="North")',
        keyPoints: [
          'Star Schema: เชื่อมตารางข้อมูลหลัก (Fact Table เช่น Sales) เข้ากับตารางอ้างอิง (Dimension Tables เช่น Products, Customers) ใน Diagram View',
          'Measures vs Calculated Columns: Measures คำนวณตามบริบทของ PivotTable (Filter Context) จึงประหยัด RAM และยืดหยุ่นกว่า Calculated Columns',
          'ฟังก์ชัน DAX สำคัญ: SUM(), COUNTROWS(), DIVIDE(num, den, 0) (กันหารด้วย 0 อัตโนมัติ) และ CALCULATE(measure, filter)',
          'หมายเหตุ: Power Pivot Add-in เต็มรูปแบบใช้งานได้บน Excel for Windows (บน Mac ใช้ PivotTable จาก Single/Power Query Table แทน)',
        ],
      },
      {
        id: 'financial-statistical',
        title: '3. Financial & Statistical Functions (PMT, XNPV, XIRR, RANK.EQ, STDEV.S)',
        summary: 'ฟังก์ชันมาตรฐานสำหรับงานวิเคราะห์สินเชื่อ ประเมินผลตอบแทนโครงการลงทุน และจัดอันดับ/วัดการกระจายตัวของข้อมูล',
        formulaHighlight: '=PMT(6%/12, 36, -500000)  |  =XIRR(CashFlows, Dates)  |  =RANK.EQ(B2, $B$2:$B$20, 0)',
        keyPoints: [
          'PMT(rate, nper, pv): คำนวณค่างวดผ่อนชำระคงที่ — อย่าลืมหารอัตราดอกเบี้ยต่อปีด้วย 12 และคูณจำนวนปีด้วย 12 หากผ่อนเป็นรายเดือน',
          'XNPV & XIRR: ประเมินความคุ้มค่าโครงการลงทุนจากกระแสเงินสด (Cash Flows) ที่เกิดขึ้นตามวันที่จริง (แม่นยำกว่า NPV/IRR แบบงวดเท่ากัน)',
          'RANK.EQ(number, ref, [order]): จัดอันดับค่า (ใส่ order = 0 เพื่อเรียงจากมากไปน้อย เช่น ยอดขายสูงสุดได้อันดับ 1)',
          'STDEV.S(range): วัดส่วนเบี่ยงเบนมาตรฐานเพื่อดูความผันผวนของยอดขายหรือผลผลิต',
        ],
        table: {
          headers: ['Function', 'Syntax', 'ผลลัพธ์ / การใช้งาน'],
          rows: [
            ['PMT', '=PMT(6%/12, 36, -500000)', '15,210.97 บาท/เดือน (กู้ 5 แสน 3 ปี)'],
            ['XIRR', '=XIRR(B2:B6, A2:A6)', 'อัตราผลตอบแทนต่อปีตามวันที่จริง (%)'],
            ['XNPV', '=XNPV(8%, B2:B6, A2:A6)', 'มูลค่าปัจจุบันสุทธิ (Discount Rate 8%)'],
            ['RANK.EQ', '=RANK.EQ(B2, $B$2:$B$10, 0)', 'อันดับที่ 1, 2, 3... (0 = มากไปน้อย)'],
            ['STDEV.S', '=STDEV.S(B2:B30)', 'ค่าความผันผวนของกลุ่มตัวอย่าง'],
          ],
        },
      },
      {
        id: 'automation-ai-excel',
        title: '4. Automation & AI (Office Scripts, VBA Basics, Python in Excel, Copilot)',
        summary: 'ยกระดับจากงาน Manual สู่ระบบอัตโนมัติด้วย Office Scripts / VBA และใช้ Python หรือ Copilot วิเคราะห์ข้อมูลใน Excel 365',
        keyPoints: [
          'Office Scripts (แท็บ Automate): บันทึกขั้นตอนการทำงานเป็น TypeScript (ใช้ได้ทั้งบน Excel Web และ Desktop) และนำไปต่อกับ Power Automate ได้',
          'VBA Macros (.xlsm): ใช้ Macro Recorder บันทึกคำสั่งซ้ำๆ บน Desktop (Windows/Mac) เพื่อสร้างปุ่มกดรันงานอัตโนมัติ',
          'Python in Excel (=PY()): พิมพ์โค้ด Python (pandas, matplotlib, seaborn) ลงในเซลล์ Excel โดยตรงเพื่อทำ Statistical Analysis และ Chart ขั้นสูงบนคลาวด์',
          'Copilot in Excel 365: สั่งด้วยภาษาธรรมชาติให้ช่วยสร้างสูตรซับซ้อน, ไฮไลต์เงื่อนไข, สรุป PivotTable และหา Insight จาก Excel Table (Ctrl+T) ได้ทันที',
        ],
      },
    ],
  },
];
