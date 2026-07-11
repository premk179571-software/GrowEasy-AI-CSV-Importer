type ResultTableProps = {
  imported: Record<string, string>[];
  skipped: { row: Record<string, string>; reason: string }[];
  totalRows: number;
};

const CRM_COLUMNS = [
  "created_at", "name", "email", "country_code",
  "mobile_without_country_code", "company", "city", "state", "country",
  "lead_owner", "crm_status", "crm_note", "data_source",
  "possession_time", "description",
];

export default function ResultTable({ imported, skipped, totalRows }: ResultTableProps) {
  const skippedHeaders = skipped.length ? ["reason", ...Object.keys(skipped[0].row)] : ["reason"];

  return (
    <div className="mt-8">
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Total rows" value={totalRows} />
        <StatCard label="Imported" value={imported.length} tone="green" />
        <StatCard label="Skipped" value={skipped.length} tone="amber" />
      </div>

      <h3 className="font-semibold mb-2">Successfully Imported Records</h3>
      <Table columns={CRM_COLUMNS} rows={imported} empty="No records were imported." />

      <h3 className="font-semibold mb-2 mt-8">Skipped Records</h3>
      <Table
        columns={skippedHeaders}
        rows={skipped.map((s) => ({ reason: s.reason, ...s.row }))}
        empty="No records were skipped 🎉"
      />
    </div>
  );
}

function Table({ columns, rows, empty }: { columns: string[]; rows: Record<string, string>[]; empty: string }) {
  if (!rows.length) {
    return <div className="text-sm text-gray-400 py-8 text-center border rounded-xl bg-white mb-6">{empty}</div>;
  }
  return (
    <div className="overflow-x-auto border rounded-xl mb-6">
      <div className="max-h-[420px] overflow-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-blue-600 text-white sticky top-0">
            <tr>
              {columns.map((c) => (
                <th key={c} className="px-4 py-3 border whitespace-nowrap">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-100">
                {columns.map((c) => (
                  <td key={c} className="border px-4 py-2 whitespace-nowrap max-w-xs truncate" title={String(row[c] ?? "")}>
                    {String(row[c] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ label, value, tone }: { label: string; value: number; tone?: string }) {
  const toneClass = tone === "green" ? "text-emerald-600" : tone === "amber" ? "text-amber-600" : "text-gray-700";
  return (
    <div className="bg-white border rounded-xl px-5 py-4">
      <div className="text-xs uppercase tracking-wide text-gray-400 mb-1">{label}</div>
      <div className={`text-2xl font-semibold ${toneClass}`}>{value}</div>
    </div>
  );
}