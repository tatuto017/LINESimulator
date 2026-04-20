import type { ReplyMessageRequest } from "@/types/line";

const LINE_REPLY_URL = "https://api.line.me/v2/bot/message/reply";

/**
 * LINE Messaging APIにリプライメッセージを送信する
 */
export async function replyMessage(
  channelAccessToken: string,
  request: ReplyMessageRequest
): Promise<void> {
  const res = await fetch(LINE_REPLY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${channelAccessToken}`,
    },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`LINE API error: ${res.status} ${error}`);
  }
}
