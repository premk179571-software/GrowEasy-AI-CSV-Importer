import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface ExtractResponse {
  imported: Record<string, string>[];
  skipped: { row: Record<string, string>; reason: string }[];
  total_imported: number;
  total_skipped: number;
  total_rows: number;
}

export async function extractLeads(
  headers: string[],
  rows: Record<string, string>[]
): Promise<ExtractResponse> {
  const res = await axios.post(`${API_BASE}/api/extract`, { headers, rows });
  return res.data;
}