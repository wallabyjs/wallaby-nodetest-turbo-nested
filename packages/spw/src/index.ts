export type SignedEmail = {
  readonly to: string;
  readonly subject: string;
  readonly body: string;
  readonly signature: string;
};

export function renderWelcomeEmail(name: string): string {
  return `Welcome ${name}, your account is ready.`;
}

export function signEmail(email: Omit<SignedEmail, "signature">): SignedEmail {
  const digest = Buffer.from(`${email.to}:${email.subject}:${email.body}`).toString("base64url");

  return {
    ...email,
    signature: digest.slice(0, 16)
  };
}