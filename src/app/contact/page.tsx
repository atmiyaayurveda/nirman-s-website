"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function ContactPage() {
  const [status, setStatus] = useState("");
  return (
    <PageShell title="Contact" tagline="Needs lawyer review before launch.">
      <div className="card p-5 space-y-2">
        <h2 className="text-2xl">Grievance officer</h2>
        <p>Name: [LAWYER TO DRAFT]</p>
        <p>Email: [LAWYER TO DRAFT]</p>
        <p>Postal address: [LAWYER TO DRAFT]</p>
        <p>Response time: [LAWYER TO DRAFT]</p>
      </div>
      <form
        className="card p-5 max-w-lg space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const name = (form.elements.namedItem("name") as HTMLInputElement).value;
          const email = (form.elements.namedItem("email") as HTMLInputElement).value;
          const details = (form.elements.namedItem("details") as HTMLTextAreaElement).value;
          const res = await fetch("/api/inquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, details, serviceType: "Contact", org: "", budget: "" }),
          });
          const data = await res.json();
          setStatus(data.ok ? "Message sent." : data.error === "not_configured" ? "The contact form is not connected yet." : "Could not send.");
        }}
      >
        <p className="text-sm">Parents only. Do not enter a child&apos;s email. See <Link href="/privacy" className="underline">Privacy</Link>.</p>
        <label className="flex gap-2 text-sm"><input type="checkbox" required /> I agree to the privacy note for this message.</label>
        <input name="name" required placeholder="Parent name" className="w-full min-h-11 px-3 rounded-xl border" />
        <input name="email" type="email" required placeholder="Parent email" className="w-full min-h-11 px-3 rounded-xl border" />
        <textarea name="details" required placeholder="Message" className="w-full min-h-24 p-3 rounded-xl border" />
        <button className="btn btn-primary" type="submit">Send</button>
        {status && <p>{status}</p>}
      </form>
    </PageShell>
  );
}
