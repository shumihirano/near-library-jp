import { LibraryCard } from "./LibraryCard";
import type { Library } from "@/lib/types";

export function LibraryList({
  results,
  empty,
}: {
  results: Library[];
  empty?: string;
}) {
  if (results.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400">
        {empty ?? "該当する図書館が見つかりませんでした"}
      </p>
    );
  }
  return (
    <div className="space-y-3">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {results.length} 件の図書館が見つかりました
      </p>
      <ul className="space-y-3">
        {results.map((lib) => (
          <li key={`${lib.systemid}:${lib.libkey}:${lib.libid}`}>
            <LibraryCard library={lib} />
          </li>
        ))}
      </ul>
    </div>
  );
}
