// Demo file — triggers R7 (DOM XSS)
import React from "react";

export function UserProfile({ bio }: { bio: string }) {
  return (
    <section>
      <h2>User Bio</h2>
      <div dangerouslySetInnerHTML={{ __html: bio }} />
    </section>
  );
}
