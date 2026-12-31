"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { SampleBadge } from "@/components/SampleBadge";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function FriendsCirclePage() {
  const store = useNirmaan();
  const [name, setName] = useState("");
  const [type, setType] = useState<"class" | "building" | "friends">("class");
  const [message, setMessage] = useState("");
  const gate = store.canCreateGroup();

  return (
    <PageShell title="Friends Circle" eyebrow="Section 16" tagline="Meet, play and learn together.">
      <p>Only parents create groups, after login with a verified mobile number and email. This build enforces that in the data layer because accounts are stored on the device. A later server must enforce the same rule.</p>
      {!store.parentSignedIn && (
        <p><Link href="/auth/login" className="btn btn-primary">Log in</Link></p>
      )}
      <section className="card p-5 space-y-3">
        <h2 className="text-2xl">My groups</h2>
        {store.groups.map((group) => (
          <Link key={group.id} href={`/friends-circle/${group.id}`} className="block card p-4">
            {group.sample && <SampleBadge />} {group.name} · {group.type}
          </Link>
        ))}
      </section>
      <form
        className="card p-5 space-y-3 max-w-lg"
        onSubmit={(e) => {
          e.preventDefault();
          const result = store.createGroup(name, type);
          setMessage(result.ok ? `Group created. Invite code ${result.code}` : result.message);
        }}
      >
        <h2 className="text-2xl">Create a group</h2>
        {!gate.ok && <p>{gate.message}</p>}
        <input className="w-full min-h-11 px-3 rounded-xl border" placeholder="Group name" value={name} onChange={(e) => setName(e.target.value)} />
        <select className="w-full min-h-11 px-3 rounded-xl border" value={type} onChange={(e) => setType(e.target.value as typeof type)}>
          <option value="class">Class</option>
          <option value="building">Building</option>
          <option value="friends">Friends</option>
        </select>
        <button className="btn btn-primary" type="submit">Create a group</button>
        {message && <p>{message}</p>}
      </form>
      <section className="card p-5">
        <h2 className="text-2xl">Safety</h2>
        <p className="text-sm text-[var(--gold-text)]">Suggested, to be confirmed</p>
        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
          <li>No public profiles.</li>
          <li>No messages between children or from strangers.</li>
          <li>Children shown only by first name.</li>
          <li>Meeting place shared per event, never a home address.</li>
          <li>Every meetup has a named supervising adult.</li>
          <li>Photos stay inside the group, with parents&apos; consent.</li>
          <li>Parents can report or remove members.</li>
          <li>Only members enter the Group Room. A parent opens the room. No recording by default. Session time limits to be decided.</li>
        </ul>
      </section>
    </PageShell>
  );
}
