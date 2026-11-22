"use client";

export default function DeleteButton() {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (
          !confirm(
            "Delete this article and its file permanently? This cannot be undone."
          )
        ) {
          e.preventDefault();
        }
      }}
      className="rounded border border-red-700 px-3 py-1.5 text-sm text-red-700"
    >
      Delete permanently
    </button>
  );
}