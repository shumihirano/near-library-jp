"use client";

export function GeoSearchButton({
  loading,
  onSearch,
}: {
  loading: boolean;
  onSearch: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-2 py-2">
      <button
        type="button"
        onClick={onSearch}
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        <span aria-hidden>📍</span>
        {loading ? "検索中…" : "現在地から近くの図書館を探す"}
      </button>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        ブラウザの位置情報を許可してください
      </p>
    </div>
  );
}
