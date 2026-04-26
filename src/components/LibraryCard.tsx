import { categoryBadgeClass } from "@/lib/category";
import { formatDistance } from "@/lib/distance";
import type { Library } from "@/lib/types";

export function LibraryCard({ library }: { library: Library }) {
  const distance = formatDistance(library.distanceKm);
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            {library.formal}
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {library.systemname}
          </p>
        </div>
        <div className="flex flex-shrink-0 flex-col items-end gap-1">
          <span
            className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${categoryBadgeClass(library.category)}`}
          >
            {library.categoryLabel}
          </span>
          {distance && (
            <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
              {distance}
            </span>
          )}
        </div>
      </div>

      <dl className="mt-3 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
        {library.address && (
          <div className="flex gap-2">
            <dt className="w-12 flex-shrink-0 text-zinc-500">住所</dt>
            <dd>
              {library.post && (
                <span className="text-zinc-500">〒{library.post} </span>
              )}
              {library.address}
            </dd>
          </div>
        )}
        {library.tel && (
          <div className="flex gap-2">
            <dt className="w-12 flex-shrink-0 text-zinc-500">電話</dt>
            <dd>
              <a
                href={`tel:${library.tel}`}
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                {library.tel}
              </a>
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-3 flex flex-wrap gap-2">
        {library.url_pc && (
          <a
            href={library.url_pc}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            公式サイト ↗
          </a>
        )}
        <a
          href={library.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Google Maps で開く ↗
        </a>
      </div>
    </article>
  );
}
