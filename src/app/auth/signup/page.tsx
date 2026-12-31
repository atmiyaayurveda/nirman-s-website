"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function SignupPage() {
  const router = useRouter();
  const { completeSignup } = useNirmaan();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  return (
    <PageShell title="Sign up" tagline="Parents create the account. Children do not sign up on their own.">
      <form
        className="card p-6 max-w-lg space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim() || !email.includes("@") || mobile.trim().length < 10 || password.length < 4) {
            setError("Fill in name, email, mobile number and a password of at least 4 characters.");
            return;
          }
          if (!consent) {
            setError("Please record the parental consent placeholder before continuing.");
            return;
          }
          completeSignup({ name, email, mobile, consent });
          router.push("/settings");
        }}
      >
        {error && <p role="alert" className="text-[var(--rosewood)]">{error}</p>}
        <label className="block text-sm font-semibold">Parent name
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border border-[var(--sand)]" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Email
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border border-[var(--sand)]" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Mobile number
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border border-[var(--sand)]" type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold">Password
          <input className="mt-1 w-full min-h-11 px-3 rounded-xl border border-[var(--sand)]" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <div className="rounded-xl border border-[var(--sand)] p-4 bg-[var(--sandalwood)] space-y-2">
          <p className="font-semibold">Parental consent placeholder</p>
          <p className="text-sm">Needs lawyer review before launch. Login verification is not consent. The verification method is Open.</p>
          <label className="flex gap-2 items-start text-sm">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 w-5 h-5" />
            I am the parent or guardian and I record this placeholder consent.
          </label>
        </div>
        <button className="btn btn-primary w-full" type="submit">Create account</button>
        <p className="text-sm">Already registered? <Link href="/auth/login" className="underline text-[var(--gold-text)]">Log in</Link></p>
      </form>
    </PageShell>
  );
}
