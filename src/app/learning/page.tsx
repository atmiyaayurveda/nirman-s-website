"use client";

import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { VIDEOS } from "@/data/content";

export default function LearningPage() {
  return (
    <PageShell title="Learning Section" eyebrow="Section 4" sample tagline="Videos for learning and revision.">
      <div className="flex gap-2">
        <Link href="/learning" className="btn btn-primary">Videos</Link>
        <Link href="/learning/value-lessons" className="btn btn-secondary">Value Lessons</Link>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {VIDEOS.map((video) => (
          <article key={video.id} className="card overflow-hidden">
            <div className="arch bg-[var(--sandalwood)] h-40 flex items-center justify-center text-[var(--maroon)]">Sample video placeholder</div>
            <div className="p-4">
              <p className="text-sm text-[var(--gold-text)]">{video.topic} · {video.stage} · {video.length}</p>
              <h2 className="text-2xl">{video.title}</h2>
              <p className="text-sm text-[var(--brown)] mt-2">{video.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
