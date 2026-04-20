import crypto from "crypto";

/**
 * LINE Webhookの署名を検証する
 */
export function verifySignature(
  channelSecret: string,
  body: string,
  signature: string
): boolean {
  const expected = crypto
    .createHmac("sha256", channelSecret)
    .update(body)
    .digest("base64");
  return expected === signature;
}
