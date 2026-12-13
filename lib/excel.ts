import type { CellValue } from "exceljs";

export const exportToExcel = async (
  filename: string,
  sheetName: string,
  headers: readonly string[],
  rows: readonly (readonly CellValue[])[],
  rightToLeft = false,
) => {
  const { Workbook } = await import("exceljs");
  const workbook = new Workbook();
  workbook.creator = "FitSync Pro";

  const worksheet = workbook.addWorksheet(sheetName, {
    properties: { defaultRowHeight: 24 },
    views: [{ state: "frozen", ySplit: 1, rightToLeft }],
  });

  worksheet.columns = headers.map((header, columnIndex) => {
    const longestValue = rows.reduce((longest, row) => {
      const value = row[columnIndex];
      const text = value instanceof Date ? value.toLocaleString() : String(value ?? "");
      return Math.max(longest, text.length);
    }, header.length);

    return { width: Math.min(Math.max(longestValue + 2, 12), 42) };
  });

  worksheet.addRow([...headers]);
  worksheet.addRows(rows.map((row) => [...row]));
  worksheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: 1, column: headers.length },
  };

  const headerRow = worksheet.getRow(1);
  headerRow.height = 32;
  headerRow.eachCell((cell) => {
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF2D5BFF" } };
    cell.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
    cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
  });

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;

    row.height = 25;
    row.eachCell((cell) => {
      cell.alignment = {
        vertical: "middle",
        horizontal: rightToLeft ? "right" : "left",
        wrapText: true,
      };
      cell.border = { bottom: { style: "thin", color: { argb: "FFE5E7EB" } } };

      if (typeof cell.value === "number") {
        cell.numFmt = "#,##0.##";
      } else if (cell.value instanceof Date) {
        cell.numFmt = "yyyy-mm-dd hh:mm";
      }

      if (rowNumber % 2 === 0) {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF3F6FC" } };
      }
    });
  });

  const workbookBuffer = await workbook.xlsx.writeBuffer();
  const arrayBuffer = new ArrayBuffer(workbookBuffer.byteLength);
  new Uint8Array(arrayBuffer).set(workbookBuffer);
  const blob = new Blob([arrayBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
};
