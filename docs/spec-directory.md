# ディレクトリ構成仕様

## プロジェクト全体

```
LINESimulator/
├── docs/                          # ドキュメント
│   ├── tasks/                     # タスク指示書
│   ├── DESIGN.md                  # デザイン仕様
│   ├── spec-directory.md          # ディレクトリ構成仕様（本ファイル）
│   └── spec-samplebot.md          # サンプルbot仕様
├── simulator/                     # LINE シュミレータ（Next.js）
└── sample-bot/                    # サンプルbot（Next.js）
```

---

## simulator/（LINEシュミレータ）

LINE Messaging API 開発者向け。チャット画面でメッセージを送信し、指定のWebhookエンドポイントへイベントを転送する。

### 技術スタック

| レイヤー | 技術 |
| --- | --- |
| フロントエンド | Next.js 15 (App Router), TypeScript, Tailwind CSS |
| バックエンド | Next.js API Routes |
| データベース | MySQL |

### ディレクトリ構成

```
simulator/
├── app/                           # Next.js App Router
│   ├── layout.tsx                 # ルートレイアウト
│   ├── page.tsx                   # トップページ（シュミレータUI）
│   ├── globals.css                # グローバルスタイル
│   └── api/
│       └── webhook/
│           └── route.ts           # Webhook送信APIルート
├── components/                    # UIコンポーネント（フィーチャー別）
│   ├── chat/                      # チャットUI
│   │   ├── ChatWindow.tsx         # チャット画面全体
│   │   ├── ChatMessage.tsx        # メッセージバブル
│   │   └── ChatInput.tsx          # メッセージ入力欄
│   ├── settings/                  # 設定UI
│   │   └── WebhookSettings.tsx    # Webhook URL・Channel Secret設定
│   └── ui/                        # 共通UIコンポーネント
│       └── Button.tsx
├── hooks/                         # カスタムフック
│   └── useChat.ts                 # チャット状態管理フック
├── lib/                           # ユーティリティ・外部連携
│   ├── db/                        # データベース接続・クエリ
│   │   └── client.ts              # MySQLクライアント
│   └── line/                      # LINE API関連
│       └── webhook.ts             # Webhook送信・署名生成
├── repositories/                  # データアクセス層（リポジトリパターン）
│   └── messageRepository.ts       # チャット履歴のCRUD
├── types/                         # TypeScript型定義
│   └── line.ts                    # LINE Messaging API型
├── public/                        # 静的ファイル
├── .env.local                     # 環境変数（Git管理外）
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── package.json
```

### 環境変数（.env.local）

```
# データベース設定
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=line_simulator
```

---

## sample-bot/（サンプルbot）

LINE Messaging API の Webhook を受信し、メッセージイベントに対してオウム返しを行うサンプル実装。

### 技術スタック

| レイヤー | 技術 |
| --- | --- |
| フロントエンド | Next.js 15 (App Router), TypeScript, Tailwind CSS |
| バックエンド | Next.js API Routes |

### ディレクトリ構成

```
sample-bot/
├── app/                           # Next.js App Router
│   ├── layout.tsx                 # ルートレイアウト
│   ├── page.tsx                   # トップページ（説明ページ）
│   ├── globals.css                # グローバルスタイル
│   └── api/
│       └── webhook/
│           └── route.ts           # Webhook受信・処理APIルート
├── components/                    # UIコンポーネント
│   └── ui/                        # 共通UIコンポーネント
├── hooks/                         # カスタムフック
├── lib/                           # ユーティリティ・外部連携
│   └── line/                      # LINE API関連
│       ├── client.ts              # LINE APIクライアント（リプライ送信）
│       └── signature.ts           # Webhook署名検証
├── types/                         # TypeScript型定義
│   └── line.ts                    # LINE Messaging API型
├── public/                        # 静的ファイル
├── .env.local                     # 環境変数（Git管理外）
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── package.json
```

### 環境変数（.env.local）

```
LINE_CHANNEL_SECRET=
LINE_CHANNEL_ACCESS_TOKEN=
```

---

## 設計方針

- **フィーチャー別コンポーネント管理**: コンポーネントはファイルタイプではなく機能単位でディレクトリを分割する
- **リポジトリパターン**: データアクセスは `repositories/` に集約し、ビジネスロジックと分離する（simulator）
- **型安全**: すべてのLINE API通信に TypeScript 型定義を使用する
- **環境変数**: 認証情報はすべて `.env.local` で管理し、ソースコードに含めない
- **依存性の注入**: 疎結合を保つため、外部依存はコンストラクタ・引数で注入する
