/**
 * Neutralizes spreadsheet formula injection (CSV/Excel cells starting with =, +, -, @, tab, CR)
 * and safely escapes RFC 4180 CSV values.
 */
export function csvEscapeCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function buildCsv(
  headers: string[],
  rows: Array<Array<unknown>>
): string {
  const headerLine = headers.map(csvEscapeCell).join(",");
  const dataLines = rows.map((row) => row.map(csvEscapeCell).join(","));
  return [headerLine, ...dataLines].join("\r\n");
}
