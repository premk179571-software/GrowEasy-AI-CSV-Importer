const CRM_STATUS_VALUES = new Set([
  "GOOD_LEAD_FOLLOW_UP",
  "DID_NOT_CONNECT",
  "BAD_LEAD",
  "SALE_DONE",
]);

const DATA_SOURCE_VALUES = new Set([
  "leads_on_demand",
  "meridian_tower",
  "eden_park",
  "varah_swamy",
  "sarjapur_plots",
]);

const CRM_FIELDS = [
  "created_at", "name", "email", "country_code",
  "mobile_without_country_code", "company", "city", "state", "country",
  "lead_owner", "crm_status", "crm_note", "data_source",
  "possession_time", "description",
];

function normalizeRecord(raw) {
  const record = {};
  for (const field of CRM_FIELDS) {
    let value = raw?.[field];
    if (value === undefined || value === null) value = "";
    value = String(value).trim().replace(/\r\n|\r|\n/g, "\\n");
    record[field] = value;
  }
  if (record.crm_status && !CRM_STATUS_VALUES.has(record.crm_status)) record.crm_status = "";
  if (record.data_source && !DATA_SOURCE_VALUES.has(record.data_source)) record.data_source = "";
  return record;
}

function isValidRecord(record) {
  const hasEmail = Boolean(record.email && record.email.includes("@"));
  const hasMobile = Boolean(record.mobile_without_country_code);
  return hasEmail || hasMobile;
}

function sanitizeDate(record) {
  if (record.created_at) {
    const d = new Date(record.created_at);
    if (Number.isNaN(d.getTime())) {
      record.crm_note = record.crm_note
        ? `${record.crm_note} | original_date:${record.created_at}`
        : `original_date:${record.created_at}`;
      record.created_at = "";
    }
  }
  return record;
}

module.exports = { CRM_FIELDS, normalizeRecord, isValidRecord, sanitizeDate };