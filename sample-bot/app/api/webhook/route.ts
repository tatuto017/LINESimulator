import { NextRequest, NextResponse } from "next/server";
import { verifySignature } from "@/lib/line/signature";
import { replyMessage } from "@/lib/line/client";
import type {
  WebhookRequestBody,
  MessageEvent,
  FollowEvent,
  UnfollowEvent,
  PostbackEvent,
  UnsendEvent,
  WebhookEvent,
  TextMessage,
} from "@/types/line";

const CHANNEL_SECRET = process.env.LINE_CHANNEL_SECRET ?? "";
const CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN ?? "";

/**
 * LINE Webhookを受信してオウム返しを行うAPIルート
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  const rawBody = await req.text();
  const signature = req.headers.get("x-line-signature") ?? "";

  if (!verifySignature(CHANNEL_SECRET, rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const body: WebhookRequestBody = JSON.parse(rawBody);

  await Promise.all(body.events.map((event) => handleEvent(event)));

  return NextResponse.json({ ok: true });
}

/**
 * 各イベントを振り分けて処理する
 */
async function handleEvent(event: WebhookEvent): Promise<void> {
  switch (event.type) {
    case "message":
      await handleMessageEvent(event as MessageEvent);
      break;
    case "follow":
      await handleFollowEvent(event as FollowEvent);
      break;
    case "unfollow":
      handleUnfollowEvent(event as UnfollowEvent);
      break;
    case "postback":
      await handlePostbackEvent(event as PostbackEvent);
      break;
    case "unsend":
      handleUnsendEvent(event as UnsendEvent);
      break;
  }
}

/** メッセージイベント: オウム返し */
async function handleMessageEvent(event: MessageEvent): Promise<void> {
  if (event.message.type !== "text") return;

  const textMessage = event.message as TextMessage;
  await replyMessage(CHANNEL_ACCESS_TOKEN, {
    replyToken: event.replyToken,
    messages: [{ type: "text", text: textMessage.text }],
  });
}

/** フォローイベント: アクションなし */
async function handleFollowEvent(_event: FollowEvent): Promise<void> {
  // アクションなし
}

/** フォロー解除イベント: アクションなし */
function handleUnfollowEvent(_event: UnfollowEvent): void {
  // アクションなし
}

/** ポストバックイベント: アクションなし */
async function handlePostbackEvent(_event: PostbackEvent): Promise<void> {
  // アクションなし
}

/** 送信取消イベント: アクションなし */
function handleUnsendEvent(_event: UnsendEvent): void {
  // アクションなし
}
