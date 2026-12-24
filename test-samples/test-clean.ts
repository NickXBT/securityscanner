// Upload in CODE FILES tab — clean file (expected: 0 findings, Score 100, Grade A+)
export function loadConfig() {
  return {
    apiKey: process.env.API_KEY ?? "",
    databaseUrl: process.env.DATABASE_URL ?? ""
  };
}
