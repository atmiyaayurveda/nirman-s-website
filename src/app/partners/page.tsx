"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function PartnersPage() {
  const [referrals, setReferrals] = useState(25);
  const [avgOrder, setAvgOrder] = useState(30);
  const [foundingRate, setFoundingRate] = useState(true);

  const rate = foundingRate ? 0.4 : 0.3;
  const monthlyEstimate = Math.round(referrals * avgOrder * rate);

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="text-xs font-bold text-[#f5b700]">Affiliate &amp; Educator Partner Program (Reference Model)</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Partners: Earn 30% (40% Founding Rate)
        </h1>
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
          Educators, homeschool bloggers, and STEM creators share free labs and Playbooks with families and earn commission on paid passes and eBooks.
        </p>
      </div>

      <div className="bg-white rounded-2xl border-2 border-[#001f3f] p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-2xl font-bold text-[#001f3f]">
          Interactive Earnings Estimator
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="part-refs" className="block text-sm font-bold text-[#001f3f] mb-1">
                Monthly Referred Passes / eBooks: {referrals}
              </label>
              <input id="part-refs" type="range" min="5" max="200" step="5" value={referrals} onChange={(e) => setReferrals(Number(e.target.value))} className="w-full" />
            </div>

            <div>
              <label htmlFor="part-order" className="block text-sm font-bold text-[#001f3f] mb-1">
                Average Pass Value ($): ${avgOrder}
              </label>
              <input id="part-order" type="range" min="10" max="200" step="5" value={avgOrder} onChange={(e) => setAvgOrder(Number(e.target.value))} className="w-full" />
            </div>

            <div className="flex items-center gap-3">
              <input
                id="part-rate"
                type="checkbox"
                checked={foundingRate}
                onChange={(e) => setFoundingRate(e.target.checked)}
                className="w-5 h-5"
              />
              <label htmlFor="part-rate" className="text-sm font-semibold text-[#001f3f]">
                Apply 40% Founding Partner Bonus (vs 30% Standard)
              </label>
            </div>
          </div>

          <div className="bg-[#faf7e8] rounded-2xl border border-[#e5dec9] p-6 flex flex-col justify-center space-y-2">
            <div className="text-xs font-bold text-[#92400e]">Estimated Monthly Commission ({Math.round(rate * 100)}%)</div>
            <div className="text-4xl font-extrabold text-[#001f3f]">${monthlyEstimate.toLocaleString()}</div>
            <div className="text-xs text-slate-700">Estimated Annualized: ${(monthlyEstimate * 12).toLocaleString()}</div>
          </div>
        </div>

        <Link href="/services" className="inline-flex items-center bg-[#001f3f] text-white font-bold px-5 py-3 rounded-xl text-sm min-h-[44px]">
          Contact Partnership Team
        </Link>
      </div>
    </div>
  );
}
