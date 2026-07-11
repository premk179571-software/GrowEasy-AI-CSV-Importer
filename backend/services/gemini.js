const { GoogleGenerativeAI } = require("@google/generative-ai");
const { CRM_FIELDS, normalizeRecord, isValidRecord, sanitizeDate } = require("../utils/validator");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const BATCH_SIZE = parseInt(process.env.BATCH_SIZE || "20", 10);
const MAX_RETRIES = parseInt(process.env.AI_MAX_RETRIES || "3", 10);

const RESPONSE_SCHEMA = {
  type: "array",
  items: {
    type: "object",
    properties: Object.fromEntries(CRM_FIELDS.map((f) => [f, { type: "string" }])),
    required: CRM_FIELDS,
  },
};

function buildPrompt(headers, rows) {
  return `You are an expert CRM data-mapping engine. You will be given raw CSV rows
whose column names are unknown and inconsistent (Facebook Lead Ads, Google Ads,
real-estate CRM exports, manual spreadsheets, etc). Map each row into this
EXACT target schema:

${CRM_FIELDS.join(", ")}

Rules:
- created_at: date parseable by JS \`new Date(created_at)\`, prefer "YYYY-MM-DD HH:mm:ss".
- name: full name (combine first/last if separate).
- email: PRIMARY email only. Extra emails go into crm_note as "extra_email:<value>".
- mobile_without_country_code: PRIMARY phone, digits only. Extra numbers go into
  crm_note as "extra_mobile:<value>".
- country_code: phone country code if present/inferable, else blank.
- crm_status: exactly one of GOOD_LEAD_FOLLOW_UP, DID_NOT_CONNECT, BAD_LEAD,
  SALE_DONE, or "" if no confident match. Never invent other values.
- data_source: exactly one of leads_on_demand, meridian_tower, eden_park,
  varah_swamy, sarjapur_plots, or "" if no confident match. Never invent others.
- crm_note: remarks, follow-up notes, extra emails/phones, and anything useful
  that doesn't map elsewhere. Combine with " | ".
- Every field must be present in output, using "" if unknown. Never omit a key.
- No literal newline characters inside any field value.

Source headers: ${JSON.stringify(headers)}
Source rows (preserve order): ${JSON.stringify(rows)}

Return ONLY a JSON array of ${rows.length} objects, same order, matching the
schema exactly. No markdown, no commentary.`;
}

async function callGeminiWithRetry(prompt, attempt = 1) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-flash-lite-latest",
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.1,
      },
    });
    const result = await model.generateContent(prompt);
    const parsed = JSON.parse(result.response.text());
    if (!Array.isArray(parsed)) throw new Error("AI response was not a JSON array");
    return parsed;
  } catch (err) {
    if (attempt < MAX_RETRIES) {
      await new Promise((r) => setTimeout(r, 500 * 2 ** (attempt - 1)));
      return callGeminiWithRetry(prompt, attempt + 1);
    }
    throw err;
  }
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function extractCrmRecords(headers, rows) {
  const batches = chunk(rows, BATCH_SIZE);
  const imported = [];
  const skipped = [];

  for (const batchRows of batches) {
    const prompt = buildPrompt(headers, batchRows);
    try {
      const aiResults = await callGeminiWithRetry(prompt);
      for (let i = 0; i < batchRows.length; i++) {
        const aiRecord = aiResults[i];
        if (!aiRecord) {
          skipped.push({ row: batchRows[i], reason: "AI did not return a mapping for this row" });
          continue;
        }
        let record = normalizeRecord(aiRecord);
        record = sanitizeDate(record);
        if (isValidRecord(record)) {
          imported.push(record);
        } else {
          skipped.push({ row: batchRows[i], reason: "No email or mobile number found" });
        }
      }
    } catch (err) {
      for (const row of batchRows) {
        skipped.push({ row, reason: `AI batch processing failed: ${err.message}` });
      }
    }
}
  return { imported, skipped };
}

module.exports = { extractCrmRecords };