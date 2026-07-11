const express = require("express");
const multer = require("multer");
const { parseCsv } = require("../utils/parser");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const isCsv = file.mimetype === "text/csv" || file.originalname.toLowerCase().endsWith(".csv");
    if (!isCsv) return cb(new Error("Only .csv files are supported"));
    cb(null, true);
  },
});

router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  try {
    const { headers, rows } = parseCsv(req.file.buffer);
    res.json({ headers, rows, total_rows: rows.length });
  } catch (err) {
    res.status(400).json({ error: "Failed to parse CSV", details: err.message });
  }
});

module.exports = router;