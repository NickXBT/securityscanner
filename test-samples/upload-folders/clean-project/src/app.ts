export function greet(name: string): string {
  const safeName = name.trim() || "Developer";
  return `Hello, ${safeName}!`;
}

export async function getUserSafe(db: { query: (sql: string, params: string[]) => Promise<unknown> }, userId: string) {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("Missing API_KEY environment variable");
  }
  return db.query("SELECT id, name FROM users WHERE id = $1", [userId]);
}
