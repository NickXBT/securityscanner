// Upload in CODE FILES tab — triggers R1, R2, R3, R4 (4 Critical findings)
// All values are synthetic placeholders for testing only.
export const API_KEY = "DEMO_FAKE_KEY_1234567890";
export const DATABASE_URL = "postgres://demo_user:demo_pass_only@localhost:5432/testdb";

export function leakUserHandler(req: any, res: any) {
  const user = {
    username: "demo",
    password: "demo_not_a_real_password",
    accessToken: "demo_fake_token_placeholder"
  };
  return res.json(user);
}
