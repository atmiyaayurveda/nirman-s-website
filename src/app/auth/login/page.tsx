"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function LoginPage() {
  const router = useRouter();
  const { signInParent } = useNirmaan();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 4) {
      setError("Please enter a valid email address and a password of at least 4 characters.");
      return;
    }
    setError("");
    const derivedName = email.split("@")[0].replace(/[._-]/g, " ");
    signInParent(derivedName || "Parent Account", email);
    router.push("/dashboard");
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-2xl border border-[#e5dec9] shadow-sm space-y-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-bold text-[#001f3f]">Parent Account Sign In</h1>
          <p className="text-sm text-slate-700">
            Access your family&apos;s Planner &amp; Tracker, Playbook progress, and child profiles.
          </p>
        </div>

        {error && (
          <div role="alert" className="bg-red-50 border border-red-200 text-red-900 text-sm p-3 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-bold text-[#001f3f] mb-1.5">
              Parent Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parent@example.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#001f3f] text-sm"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm font-bold text-[#001f3f] mb-1.5">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#001f3f] text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#001f3f] hover:bg-[#0a2a4d] text-white font-bold py-3 rounded-xl text-sm min-h-[44px] transition-colors"
          >
            Sign In to Parent Dashboard
          </button>
        </form>

        <div className="border-t border-[#e5dec9] pt-4 text-sm text-slate-700 flex flex-wrap justify-between gap-2">
          <span>New to Nirmaan?</span>
          <Link href="/auth/signup" className="font-bold text-[#92400e] underline">
            Create Parent Account
          </Link>
        </div>
      </div>
    </div>
  );
}
