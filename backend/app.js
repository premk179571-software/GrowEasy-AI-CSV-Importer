require("dotenv").config();
const express = require("express");
const cors = require("cors");

const uploadRoute = require("./routes/upload");
const extractRoute = require("./routes/extract");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "*" }));
app.use(express.json({ limit: "15mb" }));

app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/upload", uploadRoute);
app.use("/api/extract", extractRoute);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));