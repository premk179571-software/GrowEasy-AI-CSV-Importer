"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import Papa from "papaparse";

type UploadBoxProps = {
  onDataParsed: (data: any[]) => void;
};

export default function UploadBox({ onDataParsed }: UploadBoxProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        Papa.parse(acceptedFiles[0], {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            onDataParsed(results.data as any[]);
          },
        });
      }
    },
    [onDataParsed]
  );

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "text/csv": [".csv"],
    },
    multiple: false,
    onDrop,
  });

  return (
    <div
      {...getRootProps()}
      className="w-full border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-blue-500 transition cursor-pointer"
    >
      <input {...getInputProps()} />

      <Upload className="mx-auto text-blue-600" size={60} />

      <h2 className="text-2xl font-bold mt-5">
        Upload CSV File
      </h2>

      <p className="text-gray-500 mt-2">
        Drag & Drop your CSV here
      </p>

      <p className="text-gray-400 my-4">or</p>

      <button
        type="button"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Choose CSV
      </button>

      <p className="text-sm text-gray-400 mt-4">
        Supported format: .csv
      </p>
    </div>
  );
}