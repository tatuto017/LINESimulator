/**
 * LINE Messaging API の型定義
 */

/** Webhookイベントの基底型 */
export interface WebhookEvent {
  type: string;
  timestamp: number;
  source: EventSource;
  replyToken?: string;
}

/** イベントソース */
export interface EventSource {
  type: "user" | "group" | "room";
  userId?: string;
  groupId?: string;
  roomId?: string;
}

/** メッセージイベント */
export interface MessageEvent extends WebhookEvent {
  type: "message";
  replyToken: string;
  message: Message;
}

/** メッセージ型 */
export type Message =
  | TextMessage
  | ImageMessage
  | StickerMessage;

export interface TextMessage {
  type: "text";
  id: string;
  text: string;
}

export interface ImageMessage {
  type: "image";
  id: string;
}

export interface StickerMessage {
  type: "sticker";
  id: string;
  packageId: string;
  stickerId: string;
}

/** Webhookリクエストボディ */
export interface WebhookRequestBody {
  destination: string;
  events: WebhookEvent[];
}

/** シュミレータの設定 */
export interface SimulatorConfig {
  webhookUrl: string;
  userId: string;
}

/** チャットメッセージ（UI表示用） */
export interface ChatMessage {
  id: string;
  direction: "sent" | "received";
  type: "text" | "image" | "sticker";
  text?: string;
  timestamp: Date;
}
