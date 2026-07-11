"use client";

type ConfirmButtonProps = {
  onConfirm: () => void;
  loading: boolean;
};

export default function ConfirmButton({ onConfirm, loading }: ConfirmButtonProps) {
  return (
    <div className="flex justify-end mt-6">
      <button
        onClick={onConfirm}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-60 flex items-center gap-2"
      >
        {loading && (
          <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
        )}
        {loading ? "Processing with AI..." : "Confirm & Import with AI"}
      </button>
    </div>
  );
}