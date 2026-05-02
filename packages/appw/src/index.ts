export function createMessageId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}`;
}

export function normalizeRecipient(email: string): string {
  return email.trim().toLowerCase();
}