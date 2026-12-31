"use client";

import { use, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { SampleBadge } from "@/components/SampleBadge";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function GroupPage({ params }: { params: Promise<{ group: string }> }) {
  const { group: groupId } = use(params);
  const store = useNirmaan();
  const group = store.groups.find((g) => g.id === groupId);
  const [title, setTitle] = useState("Park games");
  if (!store.parentSignedIn) return <PageShell title="Friends Circle"><p>Log in as a parent to open a group.</p></PageShell>;
  if (!group) return <PageShell title="Friends Circle"><p>Group not found.</p></PageShell>;
  if (store.parent && !group.memberParentIds.includes(store.parent.id) && !group.sample) {
    return <PageShell title="Friends Circle"><p>Only members can open this group.</p></PageShell>;
  }

  const activities = store.groupActivities.filter((a) => a.groupId === group.id);

  return (
    <PageShell title={group.name} sample={group.sample} tagline="Meet, play and learn together.">
      {group.sample && <SampleBadge />}
      <p>Invite link: <a className="underline" href={`/friends-circle/join/${group.inviteCode}`}>/friends-circle/join/{group.inviteCode}</a></p>
      <section className="card p-5">
        <h2 className="text-2xl">Common free time</h2>
        <p className="text-sm text-[var(--brown)]">Only shared free times are shown, not full planners. Sample: Monday after 14:30.</p>
        <div className="mt-3 h-10 rounded-full bg-[var(--green)]/20 flex items-center px-4">Monday 14:30–17:00</div>
      </section>
      <form
        className="card p-5 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          store.addGroupActivity({ groupId: group.id, title, when: "Saturday 10:00", host: store.parent?.name || "Parent" });
        }}
      >
        <h2 className="text-2xl">Plan an activity</h2>
        <select className="w-full min-h-11 px-3 rounded-xl border" value={title} onChange={(e) => setTitle(e.target.value)}>
          <option>Park games</option>
          <option>Building bricks</option>
          <option>Reading circle</option>
          <option>Drawing</option>
        </select>
        <button className="btn btn-primary" type="submit">Plan activity</button>
      </form>
      {activities.map((activity) => (
        <div key={activity.id} className="card p-4">
          <p>{activity.title} · {activity.when} · host {activity.host}</p>
          <p className="text-sm">Meeting place is shared per event. No home address is stored. Sample location: neighbourhood park.</p>
          <div className="flex gap-2 mt-2">
            <button type="button" className="btn btn-secondary" onClick={() => store.rsvpActivity(activity.id, "yes")}>Yes</button>
            <button type="button" className="btn btn-secondary" onClick={() => store.rsvpActivity(activity.id, "no")}>No</button>
          </div>
        </div>
      ))}
      <section className="card p-5">
        <h2 className="text-2xl">Group Room</h2>
        <p>Placeholder on our portal. Video technology is Open. No live video before legal review. No outside meeting app.</p>
      </section>
      <section className="card p-5">
        <h2 className="text-2xl">Group challenge</h2>
        <p>Sample: five outdoor games this month. Shared badge rule is Open.</p>
      </section>
    </PageShell>
  );
}
