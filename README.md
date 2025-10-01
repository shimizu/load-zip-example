# Deck.gl ZIPファイル読み込みサンプル

loaders.glライブラリを使用してZIPファイル内のGeoJSONデータを読み込み、Deck.glで地図上に可視化するReactアプリケーションです。

## 概要

このプロジェクトは、ZIPアーカイブに圧縮されたGeoJSONファイルを直接読み込み、インタラクティブなWebマップ上に表示するデモアプリケーションです。世界地図データを使用して地理的な視覚化を実現しています。

## 機能

- ZIPファイル内のGeoJSONデータの非同期読み込み
- OpenStreetMapタイルをベースマップとして表示
- インタラクティブな地図操作（ズーム、パン）
- GeoJSONポリゴンの可視化（赤色の塗りつぶし、白色のアウトライン）

## プロジェクト構造

```
├── src/
│   ├── App.jsx              # メインアプリケーションコンポーネント
│   ├── main.jsx             # Reactアプリケーションのエントリーポイント
│   ├── index.css            # スタイルシート
│   └── Layers/
│       └── index.js         # Deck.glレイヤー定義
├── public/
│   └── data/
│       └── world.zip        # 世界地図GeoJSONデータ（ZIP圧縮）
├── package.json             # プロジェクト設定と依存関係
├── vite.config.js           # Viteビルド設定
└── index.html               # HTMLテンプレート
```


### インストール

```bash
# 依存パッケージのインストール
npm install
```

### 開発サーバーの起動

```bash
# 開発サーバーを起動（デフォルト: http://localhost:5173）
npm run dev
```


## コードの詳細

### ZIPファイルの読み込み処理 (src/App.jsx:22-38)

```javascript
async function zipLoader(url, parser) {
    // ZIPファイルをフェッチ
    const r = await fetchFile(url);
    
    // ZipLoaderを使用してZIPアーカイブを読み込み
    const zip = await load(r.body, ZipLoader);
    
    // ZIP内のファイル名でデータを取得
    const worldData = zip["wold.geojson"];
    
    // GeoJSONLoaderでパース
    const worldGeojson = await parse(worldData, parser);
    
    return worldGeojson;
}
```

