# Redevelopment Map

React Native + Expo アプリケーションで、Google Mapを表示します。

## 概要

このアプリケーションは、React NativeとExpoを使用して構築されたマップアプリケーションです。Web、iOS、Androidの各プラットフォームで動作します。

## 機能

- Google Mapの表示
- 東京を中心とした地図表示（緯度: 35.6762, 経度: 139.6503）
- プラットフォーム別の実装（ネイティブとWeb）

## 技術スタック

- **React Native**: モバイルアプリケーション開発フレームワーク
- **Expo SDK 54**: React Nativeの開発ツール
- **react-native-maps**: ネイティブプラットフォーム用のマップコンポーネント
- **Google Maps Embed**: Web版での地図表示

## セットアップ

### 前提条件

- Node.js (v22以上)
- npm または yarn

### インストール

```bash
npm install
```

## 実行方法

### Web版

```bash
npm run web
```

ブラウザで http://localhost:8081 にアクセスしてください。

### Android版

```bash
npm run android
```

### iOS版（macOSのみ）

```bash
npm run ios
```

## ビルド

### Web版のビルド

```bash
npx expo export --platform web
```

ビルドされたファイルは `dist` ディレクトリに出力されます。

## プロジェクト構造

```
.
├── App.js                 # メインアプリケーションファイル
├── components/
│   ├── Map.native.js     # ネイティブプラットフォーム用のMapコンポーネント
│   └── Map.web.js        # Web版用のMapコンポーネント
├── assets/               # 画像やアイコンなどのアセット
├── app.json              # Expo設定ファイル
├── package.json          # 依存関係の定義
└── index.js              # エントリーポイント

```

## デプロイ済みWeb版

https://slack-message-app-puqmmb55.devinapps.com

## ライセンス

MIT
