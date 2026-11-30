---
name: spreadsheet-automation
description: Expert guide and best practices for automated spreadsheet generation, formula computation, table styling, data modeling, and XLSX/CSV export with Python (openpyxl, pandas) or Node.js.
metadata:
  author: ai-gauntlet
  version: "1.0.0"
---

# Spreadsheet Automation & Financial Modeling

This skill equips agents with standard practices for generating, structuring, styling, and automating spreadsheets (Excel `.xlsx` and `.csv`).

## 1. Core Tooling

When generating spreadsheets in user workspaces:
- **Python**: Prefer `openpyxl` for rich `.xlsx` formatting, styling, formulas, and multi-sheet workbooks.
- **Data Heavy**: Use `pandas` (`df.to_excel()`, `df.to_csv()`) when exporting large structured tabular data.
- **Node / TypeScript**: Use `exceljs` or `xlsx` when executing in JavaScript environments.

---

## 2. Professional Workbook Standards

### Layout & Structure
1. **Title Block**: Row 1-2 containing the Workbook/Report Title (16pt bold) and generated timestamp or reporting period.
2. **Table Headers**: Row 4 (or after title block). Dark background (e.g., `#1F4E79` navy, `#2D3748` slate) with bold white text.
3. **Data Rows**: Clear alignment:
   - Text & descriptions: Left-aligned
   - Numbers & Currency: Right-aligned
   - Status, Codes, Dates: Center-aligned
4. **Summary & Totals Row**: Bold font, top thin border, bottom double accounting border. Always use dynamic formulas (`=SUM(...)`), never hardcoded totals.
5. **Freeze Panes**: Always freeze the header row so column names remain visible during scrolling (e.g., `ws.freeze_panes = "A5"`).
6. **Column Auto-Width**: Calculate `max_len + 4` for each column to ensure numbers never render as `###` and text is not truncated.

---

## 3. Formatting Rules

| Data Type | Excel Format String | Example Display |
|---|---|---|
| Currency (Dollars) | `$#,##0.00` or `$#,##0` | `$1,250.00` |
| Percentage | `0.0%` | `14.5%` |
| Whole Numbers | `#,##0` | `10,450` |
| Dates | `YYYY-MM-DD` | `2026-11-27` |
| Negative Numbers | `($#,##0.00);($#,##0.00);"-"` | `($450.00)` |

---

## 4. Production openpyxl Pattern

```python
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = Workbook()
ws = wb.active
ws.title = "Financial Summary"

# Header Style
header_fill = PatternFill(start_color="1F4E79", end_color="1F4E79", fill_type="solid")
header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
border_thin = Side(style="thin", color="D9D9D9")
cell_border = Border(left=border_thin, right=border_thin, top=border_thin, bottom=border_thin)

headers = ["Item", "Category", "Q1 Actual", "Q2 Actual", "Total", "% Growth"]
ws.append(headers)

for col_idx in range(1, len(headers) + 1):
    cell = ws.cell(row=1, column=col_idx)
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center", vertical="center")

# Auto-fit columns
for col in ws.columns:
    max_len = max(len(str(cell.value or '')) for cell in col)
    col_letter = get_column_letter(col[0].column)
    ws.column_dimensions[col_letter].width = max(max_len + 4, 12)

wb.save("financial_summary.xlsx")
```
