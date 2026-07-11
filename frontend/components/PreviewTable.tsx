type PreviewTableProps = {
  data: any[];
};

export default function PreviewTable({ data }: PreviewTableProps) {
  if (!data || data.length === 0) return null;

  const headers = Object.keys(data[0]);

  return (
    <div className="mt-8 overflow-x-auto border rounded-xl">
      <table className="min-w-full border-collapse">
        <thead className="bg-blue-600 text-white sticky top-0">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-4 py-3 border">
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-100">
              {headers.map((header) => (
                <td key={header} className="border px-4 py-2">
                  {row[header]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}