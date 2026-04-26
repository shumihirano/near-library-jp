import { SearchPanel } from "@/components/SearchPanel";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto w-full max-w-2xl px-4 py-10 sm:py-16">
        <header className="mb-8 space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            近くの図書館を探す
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            現在地または住所から、あなたの近くの図書館をカーリル図書館APIで検索します。
          </p>
        </header>

        <SearchPanel />

        <footer className="mt-12 border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
          <p>
            データ提供:{" "}
            <a
              href="https://calil.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-zinc-700 dark:hover:text-zinc-300"
            >
              カーリル図書館API
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
