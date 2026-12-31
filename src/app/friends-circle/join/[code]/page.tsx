"use client";

import { use, useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function JoinGroupPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const store = useNirmaan();
  const [message, setMessage] = useState("");
  return (
    <PageShell title="Join group" tagline="Parents join with an invite link after logging in.">
      {!store.parentSignedIn ? (
        <Link href="/auth/login" className="btn btn-primary">Log in</Link>
      ) : (
        <button type="button" className="btn btn-primary" onClick={() => setMessage(store.joinGroup(code).message)}>Join with code {code}</button>
      )}
      {message && <p>{message}</p>}
    </PageShell>
  );
}
