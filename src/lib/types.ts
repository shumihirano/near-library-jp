export type CalilCategory =
  | "SMALL"
  | "MEDIUM"
  | "LARGE"
  | "UNIV"
  | "SPECIAL"
  | "BM";

export interface CalilLibraryRaw {
  systemid: string;
  systemname: string;
  libkey: string;
  libid: string;
  short: string;
  formal: string;
  url_pc: string;
  address: string;
  pref: string;
  city: string;
  post: string;
  tel: string;
  geocode: string;
  category: CalilCategory | string;
  image: string | null;
  distance?: number;
}

export interface Library {
  systemid: string;
  systemname: string;
  libkey: string;
  libid: string;
  short: string;
  formal: string;
  url_pc: string;
  address: string;
  pref: string;
  city: string;
  post: string;
  tel: string;
  category: string;
  categoryLabel: string;
  image: string | null;
  lat: number | null;
  lng: number | null;
  distanceKm: number | null;
  mapsUrl: string;
}

export type SearchMode = "geo" | "address";

export interface LibrariesQuery {
  mode: SearchMode;
  lat?: number;
  lng?: number;
  pref?: string;
  city?: string;
  limit?: number;
}

export type LibrariesErrorCode =
  | "BAD_REQUEST"
  | "UPSTREAM"
  | "RATE_LIMIT"
  | "TIMEOUT"
  | "UNKNOWN";

export interface LibrariesSuccess {
  ok: true;
  count: number;
  results: Library[];
}

export interface LibrariesError {
  ok: false;
  code: LibrariesErrorCode;
  error: string;
}

export type LibrariesResponse = LibrariesSuccess | LibrariesError;
