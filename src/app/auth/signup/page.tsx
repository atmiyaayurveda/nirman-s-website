"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useNirmaan, type StageKey } from "@/lib/nirmaanStore";

export default function SignupPage() {
  const router = useRouter();
  const { signInParent, addChild } = useNirmaan();
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [childName, setChildName] = useState("");
  const [stage, setStage] = useState<StageKey>("Primary");
  const [age, setAge] = useState("9");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !email.includes("@") || password.length < 4) {
      setError("Please fill in your name, a valid email, and a password of at least 4 characters.");
      return;
    }
    setError("");
    signInParent(parentName, email);
    if (childName.trim()) {
      const parsedAge = Math.max(2, Math.min(16, Number(age) || 8));
      addChild(childName, stage, `${stage} (Age ${parsedAge})`, parsedAge);
    }
    router.push("/dashboard");
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full bg-white p-6 sm:p-8 rounded-2xl border border-[#e5dec9] shadow-sm space-y-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-bold text-[#001f3f]">Create Parent Account</h1>
          <p className="text-sm text-slate-700">
            Parents manage all child profiles privately. Add your first child below or manage more in the Planner.
          </p>
        </div>

        {error && (
          <div role="alert" className="bg-red-50 border border-red-200 text-red-900 text-sm p-3 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="signup-name" className="block text-sm font-bold text-[#001f3f] mb-1.5">
                Parent Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="Priya Sharma"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#001f3f] text-sm"
              />
            </div>
            <div>
              <label htmlFor="signup-email" className="block text-sm font-bold text-[#001f3f] mb-1.5">
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#001f3f] text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-password" className="block text-sm font-bold text-[#001f3f] mb-1.5">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 4 characters"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#001f3f] text-sm"
            />
          </div>

          <div className="bg-[#faf7e8] p-4 rounded-xl border border-[#e5dec9] space-y-3">
            <h2 className="text-sm font-bold text-[#001f3f]">First Child Profile (Optional)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-1">
                <label htmlFor="child-name" className="block text-xs font-bold text-[#001f3f] mb-1">
                  Child Name
                </label>
                <input
                  id="child-name"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Rohan"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                />
              </div>
              <div>
                <label htmlFor="child-stage" className="block text-xs font-bold text-[#001f3f] mb-1">
                  Stage
                </label>
                <select
                  id="child-stage"
                  value={stage}
                  onChange={(e) => setStage(e.target.value as StageKey)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                >
                  <option value="Playgroup">Playgroup</option>
                  <option value="Kindergarten">Kindergarten</option>
                  <option value="Pre-primary">Pre-primary</option>
                  <option value="Primary">Primary</option>
                  <option value="Secondary">Secondary</option>
                </select>
              </div>
              <div>
                <label htmlFor="child-age" className="block text-xs font-bold text-[#001f3f] mb-1">
                  Age (2 to 16)
                </label>
                <input
                  id="child-age"
                  type="number"
                  min={2}
                  max={16}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#f5b700] hover:bg-amber-300 text-[#001f3f] font-bold py-3 rounded-xl text-sm min-h-[44px] transition-colors"
          >
            Create Account &amp; Open Planner
          </button>
        </form>

        <div className="border-t border-[#e5dec9] pt-4 text-sm text-slate-700 flex justify-between">
          <span>Already registered?</span>
          <Link href="/auth/login" className="font-bold text-[#92400e] underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
