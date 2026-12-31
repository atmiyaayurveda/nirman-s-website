"use client";

import { use, useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { STORIES } from "@/data/content";
import { useNirmaan } from "@/lib/nirmaanStore";

export default function StoryPlayerPage({ params }: { params: Promise<{ story: string }> }) {
  const { story } = use(params);
  const data = STORIES.find((s) => s.slug === story);
  const { speakText, activeChild, markWeekly } = useNirmaan();
  const [page, setPage] = useState(0);
  if (!data) return <PageShell title="Stories"><p>Story not found.</p></PageShell>;
  const last = page >= data.pages.length;

  return (
    <PageShell title={data.title} sample tagline={`${data.stage} · ${data.value}`}>
      <article className="card p-6 space-y-4">
        <div className="arch bg-[var(--sandalwood)] h-48 flex items-center justify-center">Picture placeholder</div>
        {!last ? <p className="text-xl">{data.pages[page]}</p> : (
          <div>
            <h2 className="text-2xl">Talk about it</h2>
            <p className="mt-2">{data.question}</p>
            <Link href="/family-time" className="btn btn-primary mt-3">Discuss in Family Time</Link>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-secondary" onClick={() => speakText(last ? data.question : data.pages[page])}>Read aloud</button>
          {!last && <button type="button" className="btn btn-primary" onClick={() => setPage((p) => p + 1)}>Next page</button>}
          {last && activeChild && data.weekly && <button type="button" className="btn btn-primary" onClick={() => markWeekly(activeChild.id, "story")}>Mark story done</button>}
        </div>
      </article>
      <p><Link href="/cards" className="underline">Related cards</Link> · <Link href="/journaling" className="underline">Write about this story</Link></p>
    </PageShell>
  );
}
