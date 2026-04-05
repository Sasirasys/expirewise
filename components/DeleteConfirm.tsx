"use client";

interface DeleteConfirmProps {
  isOpen: boolean;
  ingredientName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirm({
  isOpen,
  ingredientName,
  onCancel,
  onConfirm,
}: DeleteConfirmProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl shadow-lg max-w-md w-full mx-4 p-6">
        <h3 className="text-lg font-semibold mb-3">Confirm Deletion</h3>
        <p className="text-sm text-zinc-700 mb-6">
          Are you sure you want to delete{" "}
          <span className="font-semibold">{ingredientName}</span>? This cannot
          be undone.
        </p>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-rose-700 rounded-3xl text-rose-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 bg-rose-700 text-white rounded-3xl hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
