"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function LoginPage() {
  const router = useRouter();
  const { signInParent, viewSampleFamily } = useNirmaan();
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <PageShell title="Log in" tagline="Parents log in with email or mobile number.">
      <form
        className="card p-6 max-w-md space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if ((!email.includes("@") && mobile.trim().length < 10) || password.length < 4) {
            setError("Enter an email or mobile number, and a password of at least 4 characters.");
            return;
          }
          signInParent({ name: email.split("@")[0] || "Parent", email: email || `${mobile}@mobile.example`, mobile });
          router.push("/dashboard");
        }}
      >
        {error && <p role="alert" className="text-[var(--rosewood)]">{error}</p>}
        <label className="block text-sm font-semibold">Email
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border border-[var(--sand)]" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Mobile number
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border border-[var(--sand)]" type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Password
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border border-[var(--sand)]" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button className="btn btn-primary w-full" type="submit">Log in</button>
        <button className="btn btn-secondary w-full" type="button" onClick={() => { viewSampleFamily(); router.push("/dashboard"); }}>View sample family</button>
        <p className="text-sm">New here? <Link href="/auth/signup" className="underline text-[var(--gold-text)]">Sign up</Link></p>
      </form>
    </PageShell>
  );
}
