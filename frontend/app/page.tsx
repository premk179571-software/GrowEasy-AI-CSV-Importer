"use client";

import { useState } from "react";
import UploadBox from "@/components/UploadBox";
import PreviewTable from "@/components/PreviewTable";
import ConfirmButton from "@/components/ConfirmButton";
import ResultTable from "@/components/ResultTable";
import { extractLeads, ExtractResponse } from "@/lib/api";

export default function Home() {
  const [csvData, setCsvData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ExtractResponse | null>(null);

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      const headers = Object.keys(csvData[0]);
      const data = await extractLeads(headers, csvData);
      setResult(data);
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message || "AI extraction failed.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setCsvData([]);
    setResult(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center text-blue-700">
          GrowEasy AI CSV Importer
        </h1>
        <p className="text-center text-gray-600 mt-3 mb-8">
          Upload any CRM CSV and let AI convert it into GrowEasy CRM format.
        </p>

        {!result && (
          <>
            <UploadBox onDataParsed={setCsvData} />
            {csvData.length > 0 && (
              <>
                <PreviewTable data={csvData} />
                {error && (
                  <div className="mt-4 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">
                    {error}
                  </div>
                )}
                <ConfirmButton onConfirm={handleConfirm} loading={loading} />
              </>
            )}
          </>
        )}

        {result && (
          <>
            <div className="flex justify-end mb-2">
              <button
                onClick={reset}
                className="text-sm text-blue-600 underline"
              >
                Import another file
              </button>
            </div>
            <ResultTable
              imported={result.imported}
              skipped={result.skipped}
              totalRows={result.total_rows}
            />
          </>
        )}
      </div>
    </main>
  );
}