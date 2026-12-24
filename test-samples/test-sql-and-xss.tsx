// Upload in CODE FILES tab — triggers R5 (SQL Injection) & R7 (XSS) (2 High findings)
import React from "react";

export async function fetchAndRender(db: any, userId: string, bio: string) {
  const query = "SELECT * FROM users WHERE id = " + userId;
  await db.query(query);

  return <div dangerouslySetInnerHTML={{ __html: bio }} />;
}
