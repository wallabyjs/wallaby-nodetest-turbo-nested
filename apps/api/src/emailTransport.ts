import type { SignedEmail } from "@packages/spw";

export type DeliveryReceipt = {
  readonly accepted: readonly string[];
  readonly messageId: string;
};

export async function sendEmail(messageId: string, email: SignedEmail): Promise<DeliveryReceipt> {
  return {
    accepted: [email.to],
    messageId
  };
}