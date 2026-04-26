"use client";

export interface Coords {
  lat: number;
  lng: number;
  accuracy: number;
}

export function getCurrentPosition(): Promise<Coords> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      reject(new Error("このブラウザは位置情報に対応していません"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
      },
      (err) => {
        const message =
          err.code === err.PERMISSION_DENIED
            ? "位置情報の利用が許可されていません。住所検索をお試しください"
            : err.code === err.POSITION_UNAVAILABLE
              ? "位置情報を取得できませんでした"
              : err.code === err.TIMEOUT
                ? "位置情報の取得がタイムアウトしました"
                : "位置情報の取得に失敗しました";
        reject(new Error(message));
      },
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 },
    );
  });
}
