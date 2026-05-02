import { createMessageId, normalizeRecipient } from "@packages/appw";
import { readUserEmail } from "@packages/db";
import { renderWelcomeEmail, signEmail } from "@packages/spw";

import { sendEmail } from "./emailTransport.ts";

export type WelcomeEmailResult = {
  readonly accepted: readonly string[];
  readonly messageId: string;
  readonly subject: string;
};

export async function sendWelcomeEmail(userId: string, name: string): Promise<WelcomeEmailResult> {
  const recipient = normalizeRecipient(await readUserEmail(userId));
  const subject = `Welcome, ${name}`;
  const body = renderWelcomeEmail(name);
  const signedEmail = signEmail({ to: recipient, subject, body });
  const messageId = createMessageId("welcome");
  const receipt = await sendEmail(messageId, signedEmail);

  return {
    accepted: receipt.accepted,
    messageId: receipt.messageId,
    subject
  };
}