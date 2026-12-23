"use client";

import React, { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BUILDER_TEMPLATES } from "@/data/builderTemplates";
import { TemplateGamePlayer } from "@/components/TemplateGamePlayer";
import type { CustomGameQuestion } from "@/lib/nirmaanStore";

function CustomPlayInner() {
  const searchParams = useSearchParams();
  const rawData = searchParams.get("data");

  const decoded = useMemo(() => {
    if (!rawData) return null;
    try {
      return JSON.parse(decodeURIComponent(rawData)) as {
        title?: string;
        templateId?: string;
        questions?: CustomGameQuestion[];
      };
    } catch {
      return null;
    }
  }, [rawData]);

  const template =
    BUILDER_TEMPLATES.find((t) => t.id === decoded?.templateId) || BUILDER_TEMPLATES[3];

  if (!decoded) {
    return (
      <div className="bg-white rounded-2xl border border-[#e5dec9] p-8 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#001f3f]">
          Playing Default Builder Template: {template.title}
        </h1>
        <p className="text-sm text-slate-700">
          No custom game data was in the link, so you can try the default template or create a new one in the Builder.
        </p>
        <TemplateGamePlayer template={template} />
      </div>
    );
  }

  return (
    <TemplateGamePlayer
      template={template}
      customTitle={decoded.title || "Custom Lesson Game"}
      customQuestions={decoded.questions}
    />
  );
}

export default function BuilderPlayPage() {
  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-[#001f3f]">Student Class Link Player</h1>
        <Link href="/builder" className="text-xs font-bold text-[#92400e] underline">
          Back to Game Builder
        </Link>
      </div>
      <Suspense fallback={<div className="p-8 bg-white rounded-2xl border border-[#e5dec9] text-sm">Loading game...</div>}>
        <CustomPlayInner />
      </Suspense>
    </div>
  );
}
