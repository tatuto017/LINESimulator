import { NextRequest, NextResponse } from "next/server";
import { sendWebhook } from "@/lib/line/webhook";
import type { WebhookEvent } from "@/types/line";

/**
 * シュミレータからWebhookを送信するAPIルート
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const { webhookUrl, events, destination } =
      await req.json() as {
        webhookUrl: string;
        events: WebhookEvent[];
        destination: string;
      };

    if (!webhookUrl || !events) {
      return NextResponse.json(
        { error: "webhookUrl, events は必須です" },
        { status: 400 }
      );
    }

    const res = await sendWebhook(webhookUrl, events, destination);

    return NextResponse.json({
      status: res.status,
      ok: res.ok,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "不明なエラー";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
