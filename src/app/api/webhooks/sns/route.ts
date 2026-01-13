import { sendEmail } from "@/lib/aws/ses";

export async function POST(req: Request) {
  const body = await req.json();

  // 1️⃣ Confirm subscription
  if (body.Type === "SubscriptionConfirmation") {
    await fetch(body.SubscribeURL);
    return Response.json({ message: "Subscription confirmed" });
  }

  // 2️⃣ Handle notification
  if (body.Type === "Notification") {
    const message = JSON.parse(body.Message);

    if (message.eventType === "USER_REGISTERED") {
      const { email, verificationToken } = message.payload;

      const verifyLink = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify-email?token=${verificationToken}`;

      await sendEmail({
        to: email,
        subject: "Verify your account",
        body: `
Welcome!

Please verify your email by clicking the link below:

${verifyLink}

This link will expire in 30 minutes.
        `,
      });
    }
  }

  return Response.json({ ok: true });
}