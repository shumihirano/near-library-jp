import { NextRequest } from "next/server";

import { CalilError, fetchLibraries } from "@/lib/calil";
import { isPrefecture } from "@/lib/prefectures";
import type {
  LibrariesError,
  LibrariesQuery,
  LibrariesSuccess,
} from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function bad(message: string): Response {
  const body: LibrariesError = {
    ok: false,
    code: "BAD_REQUEST",
    error: message,
  };
  return Response.json(body, { status: 400 });
}

function parseNumber(v: string | null): number | undefined {
  if (v == null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const mode = sp.get("mode");

  if (mode !== "geo" && mode !== "address") {
    return bad("mode は 'geo' か 'address' を指定してください");
  }

  const query: LibrariesQuery = { mode };

  if (mode === "geo") {
    const lat = parseNumber(sp.get("lat"));
    const lng = parseNumber(sp.get("lng"));
    if (lat == null || lng == null) {
      return bad("lat / lng は数値で指定してください");
    }
    if (Math.abs(lat) > 90 || Math.abs(lng) > 180) {
      return bad("lat / lng の範囲が不正です");
    }
    query.lat = lat;
    query.lng = lng;
  } else {
    const pref = sp.get("pref")?.trim();
    if (!pref) return bad("pref は必須です");
    if (!isPrefecture(pref)) return bad("pref は47都道府県のいずれかを指定してください");
    query.pref = pref;
    const city = sp.get("city")?.trim();
    if (city) query.city = city;
  }

  const limit = parseNumber(sp.get("limit"));
  if (limit != null) {
    if (limit < 1 || limit > 100) {
      return bad("limit は 1〜100 の範囲で指定してください");
    }
    query.limit = Math.floor(limit);
  }

  try {
    const results = await fetchLibraries(query);
    const body: LibrariesSuccess = {
      ok: true,
      count: results.length,
      results,
    };
    return Response.json(body, {
      status: 200,
      headers: {
        "Cache-Control":
          "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (err) {
    if (err instanceof CalilError) {
      const body: LibrariesError = {
        ok: false,
        code: err.code,
        error: err.message,
      };
      return Response.json(body, { status: err.status });
    }
    const body: LibrariesError = {
      ok: false,
      code: "UNKNOWN",
      error: "想定外のエラーが発生しました",
    };
    return Response.json(body, { status: 500 });
  }
}
