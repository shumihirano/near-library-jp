import { categoryLabel } from "./category";
import { buildMapsUrl, parseGeocode } from "./distance";
import type {
  CalilLibraryRaw,
  LibrariesErrorCode,
  LibrariesQuery,
  Library,
} from "./types";

const ENDPOINT = "https://api.calil.jp/library";
const TIMEOUT_MS = 15_000;
const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 100;

export class CalilError extends Error {
  code: LibrariesErrorCode;
  status: number;
  constructor(code: LibrariesErrorCode, message: string, status = 502) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

function buildUrl(appkey: string, q: LibrariesQuery): string {
  const params = new URLSearchParams({
    appkey,
    format: "json",
    callback: "no",
  });
  const limit = Math.min(Math.max(q.limit ?? DEFAULT_LIMIT, 1), MAX_LIMIT);
  params.set("limit", String(limit));

  if (q.mode === "geo") {
    if (q.lat == null || q.lng == null) {
      throw new CalilError("BAD_REQUEST", "lat/lng is required for geo mode", 400);
    }
    // カーリル仕様: geocode は「経度,緯度」の順
    params.set("geocode", `${q.lng},${q.lat}`);
  } else {
    if (!q.pref) {
      throw new CalilError("BAD_REQUEST", "pref is required for address mode", 400);
    }
    params.set("pref", q.pref);
    if (q.city) params.set("city", q.city);
  }

  return `${ENDPOINT}?${params.toString()}`;
}

function normalize(raw: CalilLibraryRaw): Library {
  const coords = parseGeocode(raw.geocode);
  return {
    systemid: raw.systemid,
    systemname: raw.systemname,
    libkey: raw.libkey,
    libid: raw.libid,
    short: raw.short,
    formal: raw.formal,
    url_pc: raw.url_pc,
    address: raw.address,
    pref: raw.pref,
    city: raw.city,
    post: raw.post,
    tel: raw.tel,
    category: raw.category,
    categoryLabel: categoryLabel(raw.category),
    image: raw.image && raw.image !== "" ? raw.image : null,
    lat: coords?.lat ?? null,
    lng: coords?.lng ?? null,
    distanceKm: typeof raw.distance === "number" ? raw.distance : null,
    mapsUrl: buildMapsUrl(coords, raw.address || raw.formal),
  };
}

export async function fetchLibraries(q: LibrariesQuery): Promise<Library[]> {
  const appkey = process.env.CALIL_APPKEY;
  if (!appkey) {
    throw new CalilError(
      "UNKNOWN",
      "サーバー設定エラー: CALIL_APPKEY が未設定です",
      500,
    );
  }

  const url = buildUrl(appkey, q);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
  } catch (err) {
    if ((err as Error).name === "AbortError") {
      throw new CalilError("TIMEOUT", "図書館APIへの接続がタイムアウトしました", 504);
    }
    throw new CalilError("UPSTREAM", "図書館APIへの接続に失敗しました", 502);
  } finally {
    clearTimeout(timer);
  }

  if (res.status === 429) {
    throw new CalilError("RATE_LIMIT", "図書館APIのレート制限に達しました", 429);
  }
  if (!res.ok) {
    throw new CalilError("UPSTREAM", `図書館API応答エラー (${res.status})`, 502);
  }

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    throw new CalilError("UPSTREAM", "図書館APIの応答を解析できませんでした", 502);
  }

  if (!Array.isArray(data)) {
    return [];
  }

  return data.map((row) => normalize(row as CalilLibraryRaw));
}
