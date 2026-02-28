# Copilot Instructions - BEADON

Minecraft Bedrock Edition（統合版）アドオンプロジェクト。
BP（Behavior Pack）、RP（Resource Pack）、Script API（TypeScript）のすべてを含む。

## Build & Dev Commands

```bash
npm run build     # TypeScript → BP/scripts/main.js にバンドル
npm run watch     # ファイル変更を監視して自動ビルド
npm run clean     # BP/scripts/ を削除
npx tsc --noEmit  # 型チェックのみ（ビルドなし）
```

## Architecture

```
BP/                          # Behavior Pack（ゲームロジック）
├── manifest.json            # BP定義 + Script API依存関係
├── entities/                # エンティティ定義 (.json)
├── blocks/                  # カスタムブロック (.json)
├── items/                   # カスタムアイテム (.json)
├── scripts/                 # ⚠️ 自動生成（直接編集しない）
├── functions/               # mcfunction コマンドファイル
├── loot_tables/             # ルートテーブル
├── recipes/                 # クラフトレシピ
└── spawn_rules/             # スポーンルール

RP/                          # Resource Pack（見た目・音）
├── manifest.json            # RP定義
├── entity/                  # エンティティクライアント定義
├── models/entity/           # ジオメトリモデル (.geo.json)
├── textures/                # テクスチャ画像 (.png)
├── animations/              # アニメーション (.json)
├── animation_controllers/   # アニメーションコントローラ
├── render_controllers/      # レンダーコントローラ
├── sounds/                  # サウンドファイル
└── particles/               # パーティクル定義

src/                         # TypeScriptソース
└── main.ts                  # エントリポイント → esbuild → BP/scripts/main.js
```

## Key Conventions

- `BP/scripts/` はesbuildの出力先。手動で編集せず、`src/` のTypeScriptを編集する
- Script APIのモジュール（`@minecraft/server` 等）はesbuildで `external` 指定されており、バンドルに含まれない
- BP と RP の manifest.json は UUID で相互依存している。UUID を変更する場合は両方を更新する
- エンティティの識別子は `beadon:` 名前空間を使う（例: `beadon:custom_mob`）
- JSON ファイルには必ず `format_version` を含める

## Script API

- エントリポイント: `src/main.ts`
- ビルド出力: `BP/scripts/main.js`（ESM形式）
- 主要パッケージ: `@minecraft/server` (v2.5.0), `@minecraft/server-ui` (v2.0.0)
- ターゲット: ES2020
