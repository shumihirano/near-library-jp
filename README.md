# near-library-jp

現在地または住所から近くの図書館を検索できる Web サービス。
[カーリル図書館API](https://calil.jp/doc/api_ref.html) を利用しています。

## 主な機能

- **現在地から近い図書館一覧**: ブラウザの位置情報を使い、距離順に表示
- **住所から検索**: 都道府県（必須）+ 市区町村（任意）で検索

## 技術スタック

- Next.js 16 (App Router) / React 19
- TypeScript
- Tailwind CSS v4
- カーリルAPIキーは Next.js API ルート (`/api/libraries`) でサーバーサイドプロキシ

## ローカル開発

```bash
npm install
cp .env.example .env.local
# .env.local の CALIL_APPKEY に自分の API キーをセット
npm run dev
```

`http://localhost:3000` を開く。

### API キーの取得

[カーリル API ダッシュボード](https://calil.jp/api/dashboard/) から無料で取得できます。

## API ルート

`GET /api/libraries`

| param  | type             | required             | note                    |
| ------ | ---------------- | -------------------- | ----------------------- |
| mode   | "geo"\|"address" | yes                  |                         |
| lat    | number           | mode=geo             | -90〜90                 |
| lng    | number           | mode=geo             | -180〜180               |
| pref   | string           | mode=address         | 47都道府県のいずれか    |
| city   | string           | -                    | mode=address 時のみ有効 |
| limit  | number           | -                    | 1〜100、default 30      |

成功レスポンス:

```json
{
  "ok": true,
  "count": 12,
  "results": [
    {
      "systemid": "Tokyo_Shibuya",
      "formal": "渋谷区立中央図書館",
      "categoryLabel": "公共(小)",
      "address": "...",
      "tel": "...",
      "lat": 35.658,
      "lng": 139.701,
      "distanceKm": 1.2,
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35.658,139.701"
    }
  ]
}
```

## デプロイ (Vercel)

1. このリポジトリを GitHub にプッシュ
2. [Vercel](https://vercel.com/new) でリポジトリを Import
3. Environment Variables で `CALIL_APPKEY` を **Production / Preview / Development** すべてに登録
4. Deploy

以降、`git push origin main` で自動デプロイされます。

## データ提供

図書館データは [カーリル](https://calil.jp/) の API を利用しています。
