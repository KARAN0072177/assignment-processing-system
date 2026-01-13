import { sendEmail } from "@/lib/aws/ses";

export async function POST(req: Request) {
  const body = await req.json();

  // 1️⃣ SNS subscription confirmation
  if (body.Type === "SubscriptionConfirmation") {
    await fetch(body.SubscribeURL);
    return Response.json({ message: "Subscription confirmed" });
  }

  // 2️⃣ Actual event
  if (body.Type === "Notification") {
    const message = JSON.parse(body.Message);

    if (message.eventType === "USER_REGISTERED") {
      await sendEmail({
        to: message.payload.email,
        subject: "Verify your account",
        body: "Welcome! Please verify your email.",
      });
    }
  }

  return Response.json({ ok: true });
}