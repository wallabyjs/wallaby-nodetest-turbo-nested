import assert from "node:assert/strict";
import { mock, test } from "node:test";

import type { SignedEmail } from "@packages/spw";

const sendEmail = mock.fn(async (messageId: string, email: SignedEmail) => ({
  accepted: [email.to],
  messageId: `mocked-${messageId}`
}));

mock.module("./emailTransport.ts", {
  namedExports: {
    sendEmail
  }
});

const { sendWelcomeEmail } = await import("./emailService.ts");

test("sendWelcomeEmail normalizes the local package email and uses mocked transport", async () => {
  const result = await sendWelcomeEmail("user-1", "Ada");

  assert.deepEqual(result.accepted, ["customer.one@example.com"]);
  assert.equal(result.subject, "Welcome, Ada");
  assert.match(result.messageId, /^mocked-welcome-/);
  assert.equal(sendEmail.mock.callCount(), 1);
});