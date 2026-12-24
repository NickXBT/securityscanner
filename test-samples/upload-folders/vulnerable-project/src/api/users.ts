// Demo file — synthetic values only (triggers R2, R3 & R5)
export async function getUser(req: any, res: any, db: any) {
  const userId = req.query.id;
  const user = {
    id: userId,
    name: "Demo User",
    password: "demo_not_a_real_password",
    accessToken: "demo_fake_token_placeholder"
  };

  const query = "SELECT * FROM users WHERE id = " + userId;
  await db.query(query);

  return res.json(user);
}
