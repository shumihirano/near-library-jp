"use client";

import { FormEvent, useState } from "react";

import { PREFECTURES } from "@/lib/prefectures";

export function AddressForm({
  loading,
  onSearch,
}: {
  loading: boolean;
  onSearch: (pref: string, city: string) => void;
}) {
  const [pref, setPref] = useState("");
  const [city, setCity] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!pref) return;
    onSearch(pref, city.trim());
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <label className="flex flex-1 flex-col gap-1 text-sm">
        <span className="text-zinc-600 dark:text-zinc-300">
          都道府県 <span className="text-red-600">*</span>
        </span>
        <select
          value={pref}
          onChange={(e) => setPref(e.target.value)}
          required
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        >
          <option value="">選択してください</option>
          {PREFECTURES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-1 flex-col gap-1 text-sm">
        <span className="text-zinc-600 dark:text-zinc-300">市区町村</span>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="例: 渋谷区"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
      </label>
      <button
        type="submit"
        disabled={!pref || loading}
        className="inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-6 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {loading ? "検索中…" : "検索"}
      </button>
    </form>
  );
}
