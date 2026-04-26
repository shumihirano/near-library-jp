export function formatDistance(km: number | null): string {
  if (km == null || Number.isNaN(km)) return "";
  if (km < 1) return `${Math.round(km * 1000)}m`;
  return `${km.toFixed(1)}km`;
}

export function parseGeocode(
  s: string | null | undefined,
): { lat: number; lng: number } | null {
  if (!s) return null;
  const parts = s.trim().split(/[\s,]+/).map(Number);
  if (parts.length < 2 || parts.some((n) => Number.isNaN(n))) return null;
  const [lng, lat] = parts;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat, lng };
}

export function buildMapsUrl(
  coords: { lat: number; lng: number } | null,
  fallbackAddress: string,
): string {
  const base = "https://www.google.com/maps/search/?api=1&query=";
  if (coords) return `${base}${coords.lat},${coords.lng}`;
  return `${base}${encodeURIComponent(fallbackAddress)}`;
}
