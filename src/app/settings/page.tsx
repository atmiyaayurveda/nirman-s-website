"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { STAGES, type StageKey } from "@/data/sections";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function SettingsPage() {
  const store = useNirmaan();
  const [name, setName] = useState("");
  const [stage, setStage] = useState<StageKey>("Primary");
  const [grade, setGrade] = useState("");
  const [age, setAge] = useState("8");

  return (
    <PageShell title="Settings" tagline="Sound, motion, children, consent and local data.">
      <section className="card p-5 space-y-3">
        <h2 className="text-2xl">Account</h2>
        {store.parentSignedIn ? (
          <>
            <p>{store.parent?.name}</p>
            <p>{store.parent?.email}</p>
            <p>Mobile: {store.parent?.mobile || "Not added"}</p>
            <p>Email verified: {store.parent?.emailVerified ? "Yes" : "Verification placeholder"}</p>
            <p>Mobile verified: {store.parent?.mobileVerified ? "Yes" : "Verification placeholder"}</p>
            <div className="flex gap-2">
              <button type="button" className="btn btn-secondary" onClick={() => store.verifyPlaceholder("email")}>Mark email verified</button>
              <button type="button" className="btn btn-secondary" onClick={() => store.verifyPlaceholder("mobile")}>Mark mobile verified</button>
            </div>
            <p>Consent: {store.parent?.consent.status} · method {store.parent?.consent.method}</p>
            <button type="button" className="btn btn-secondary" onClick={store.withdrawConsent}>Withdraw consent</button>
            <button type="button" className="btn btn-primary" onClick={store.signOutParent}>Log out</button>
          </>
        ) : (
          <p>You are not logged in.</p>
        )}
      </section>

      <section className="card p-5 space-y-3">
        <h2 className="text-2xl">Children</h2>
        {store.children.map((c) => <p key={c.id}>{c.firstName} · {c.stage} · {c.gradeLabel}</p>)}
        <form
          className="grid sm:grid-cols-4 gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            store.addChild(name, stage, grade || stage, Number(age) || 8);
            setName("");
          }}
        >
          <input className="min-h-11 px-3 rounded-xl border" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} />
          <select className="min-h-11 px-3 rounded-xl border" value={stage} onChange={(e) => setStage(e.target.value as StageKey)}>
            {STAGES.map((s) => <option key={s.stage}>{s.stage}</option>)}
          </select>
          <input className="min-h-11 px-3 rounded-xl border" placeholder="Class or label" value={grade} onChange={(e) => setGrade(e.target.value)} />
          <input className="min-h-11 px-3 rounded-xl border" type="number" min={2} max={16} value={age} onChange={(e) => setAge(e.target.value)} />
          <button className="btn btn-primary sm:col-span-4" type="submit">Add child</button>
        </form>
      </section>

      <section className="card p-5 space-y-3">
        <h2 className="text-2xl">Sound and motion</h2>
        <label className="flex gap-2 items-center min-h-11"><input type="checkbox" checked={store.soundOn} onChange={(e) => store.setSoundOn(e.target.checked)} /> Sound on</label>
        <label className="flex gap-2 items-center min-h-11"><input type="checkbox" checked={store.reduceMotion} onChange={(e) => store.setReduceMotion(e.target.checked)} /> Reduce motion</label>
        <label className="flex gap-2 items-center min-h-11"><input type="checkbox" checked={store.hideMascot} onChange={(e) => store.setHideMascot(e.target.checked)} /> Hide Mascot Guide</label>
        <p className="text-sm text-[var(--brown)]">Language: English only.</p>
      </section>

      <button type="button" className="btn btn-secondary" onClick={store.resetLocalData}>Clear local data</button>
    </PageShell>
  );
}
