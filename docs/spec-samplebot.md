# サンプルbotの仕様

## 概要
- Messaging APIからのWebhookを受け取り、APIにレスポンスを返す
- Messaging APIの仕様
  - https://developers.line.biz/ja/reference/messaging-api/

## 実装対象のAPI
- メッセージ受信イベント
  - https://developers.line.biz/ja/docs/messaging-api/receiving-messages/
    - メッセージイベント
    - 送信取消イベント
    - フォローイベント
    - フォロー解除イベント
    - ポストバックイベント
  - メッセージイベントはオウム返し、それ以外はアクションなしのレスポンスを返す
