import { publishUserEvent } from "@/lib/aws/sns";

export async function POST() {
  await publishUserEvent({
    eventType: "USER_REGISTERED",
    payload: {
      email: process.env.SES_SENDER_EMAIL,
    },
  });

  return Response.json({
    message: "SNS event published",
  });
}