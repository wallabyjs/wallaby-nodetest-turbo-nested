const users = new Map<string, string>([
  ["user-1", "Customer.One@Example.COM"],
  ["user-2", "customer.two@example.com"]
]);

export async function readUserEmail(userId: string): Promise<string> {
  const email = users.get(userId);

  if (!email) {
    throw new Error(`No email address found for ${userId}`);
  }

  return email;
}