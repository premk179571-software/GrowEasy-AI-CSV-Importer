const express = require("express");
const fs = require("fs");
const path = require("path");
const { extractCrmRecords } = require("../services/gemini");

const router = express.Router();
const LOG_FILE = path.join(__dirname, "..", "debug.log");

function logToFile(message) {
  const line = `[${new Date().toISOString()}] ${message}\n`;
  fs.appendFileSync(LOG_FILE, line);
}

router.post("/", async (req, res) => {
  logToFile("Received /api/extract request");
  const { headers, rows } = req.body;

  if (!Array.isArray(rows) || rows.length === 0) {
    logToFile("ERROR: No rows provided");
    return res.status(400).json({ error: "No rows provided for extraction" });
  }
  if (!Array.isArray(headers) || headers.length === 0) {
    logToFile("ERROR: No headers provided");
    return res.status(400).json({ error: "No headers provided" });
  }

  try {
    logToFile(`Processing ${rows.length} rows...`);
    const { imported, skipped } = await extractCrmRecords(headers, rows);
    logToFile(`Success: ${imported.length} imported, ${skipped.length} skipped`);
    res.json({
      imported,
      skipped,
      total_imported: imported.length,
      total_skipped: skipped.length,
      total_rows: rows.length,
    });
  } catch (err) {
    logToFile(`FATAL ERROR: ${err.message}`);
    logToFile(`STACK: ${err.stack}`);
    res.status(500).json({ error: "AI extraction failed", details: err.message });
  }
});

module.exports = router;