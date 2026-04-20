/**
 * LINE Messaging API の型定義（サンプルbot用）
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

/** フォローイベント */
export interface FollowEvent extends WebhookEvent {
  type: "follow";
  replyToken: string;
}

/** フォロー解除イベント */
export interface UnfollowEvent extends WebhookEvent {
  type: "unfollow";
}

/** ポストバックイベント */
export interface PostbackEvent extends WebhookEvent {
  type: "postback";
  replyToken: string;
  postback: {
    data: string;
    params?: Record<string, string>;
  };
}

/** 送信取消イベント */
export interface UnsendEvent extends WebhookEvent {
  type: "unsend";
  unsend: {
    messageId: string;
  };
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

/** リプライメッセージリクエスト */
export interface ReplyMessageRequest {
  replyToken: string;
  messages: ReplyMessage[];
}

/** リプライメッセージ */
export interface ReplyMessage {
  type: "text";
  text: string;
}
