const { parse } = require("csv-parse/sync");

function parseCsv(buffer) {
  const content = buffer.toString("utf-8");
  const records = parse(content, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    bom: true,
  });
  if (records.length === 0) {
    throw new Error("CSV file has no data rows");
  }
  return { headers: Object.keys(records[0]), rows: records };
}

module.exports = { parseCsv };