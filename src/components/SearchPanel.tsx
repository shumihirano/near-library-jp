"use client";

import { useCallback, useState } from "react";

import { AddressForm } from "./AddressForm";
import { ErrorBanner } from "./ErrorBanner";
import { GeoSearchButton } from "./GeoSearchButton";
import { LibraryList } from "./LibraryList";
import { getCurrentPosition } from "@/hooks/useGeolocation";
import type {
  LibrariesResponse,
  Library,
  SearchMode,
} from "@/lib/types";

type SearchedKind = "geo" | "address" | null;

async function fetchLibraries(
  search: URLSearchParams,
): Promise<Library[]> {
  const res = await fetch(`/api/libraries?${search.toString()}`);
  const json = (await res.json()) as LibrariesResponse;
  if (!json.ok) throw new Error(json.error);
  return json.results;
}

export function SearchPanel() {
  const [mode, setMode] = useState<SearchMode>("geo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Library[]>([]);
  const [searched, setSearched] = useState<SearchedKind>(null);

  const handleGeoSearch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const coords = await getCurrentPosition();
      const params = new URLSearchParams({
        mode: "geo",
        lat: String(coords.lat),
        lng: String(coords.lng),
        limit: "20",
      });
      const list = await fetchLibraries(params);
      setResults(list);
      setSearched("geo");
    } catch (err) {
      const message = err instanceof Error ? err.message : "検索に失敗しました";
      setError(message);
      setResults([]);
      // 位置情報拒否のときは住所タブへ誘導
      if (message.includes("許可されていません")) {
        setMode("address");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handleAddressSearch = useCallback(
    async (pref: string, city: string) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          mode: "address",
          pref,
          limit: "50",
        });
        if (city) params.set("city", city);
        const list = await fetchLibraries(params);
        setResults(list);
        setSearched("address");
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "検索に失敗しました";
        setError(message);
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        className="grid grid-cols-2 gap-1 rounded-full bg-zinc-100 p-1 dark:bg-zinc-800"
      >
        {(
          [
            { id: "geo", label: "現在地から探す" },
            { id: "address", label: "住所から探す" },
          ] as const
        ).map((tab) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              onClick={() => setMode(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-50"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        {mode === "geo" ? (
          <GeoSearchButton loading={loading} onSearch={handleGeoSearch} />
        ) : (
          <AddressForm loading={loading} onSearch={handleAddressSearch} />
        )}
      </div>

      {error && <ErrorBanner message={error} />}

      {loading && (
        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          検索中…
        </p>
      )}

      {!loading && searched && (
        <LibraryList
          results={results}
          empty={
            searched === "address"
              ? "該当する図書館が見つかりませんでした。市区町村名(例:渋谷区)を確認してください"
              : "近くに図書館が見つかりませんでした"
          }
        />
      )}
    </div>
  );
}
