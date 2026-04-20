import type { WebhookRequestBody, WebhookEvent } from "@/types/line";

/** シュミレータ用ダミー署名（検証不要） */
const DUMMY_SIGNATURE = "simulator-dummy-signature";

/**
 * WebhookイベントをエンドポイントへPOSTする
 */
export async function sendWebhook(
  webhookUrl: string,
  events: WebhookEvent[],
  destination: string
): Promise<Response> {
  const body: WebhookRequestBody = { destination, events };
  const bodyJson = JSON.stringify(body);

  return fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Line-Signature": DUMMY_SIGNATURE,
    },
    body: bodyJson,
  });
}
