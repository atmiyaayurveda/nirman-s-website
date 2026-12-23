import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUILDER_TEMPLATES } from "@/data/builderTemplates";
import { TemplateGamePlayer } from "@/components/TemplateGamePlayer";

export function generateStaticParams() {
  return BUILDER_TEMPLATES.map((t) => ({ template: t.id }));
}

export default async function DemoTemplatePage({
  params,
}: {
  params: Promise<{ template: string }>;
}) {
  const { template: templateId } = await params;
  const tpl = BUILDER_TEMPLATES.find((t) => t.id === templateId);
  if (!tpl) notFound();

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-bold text-[#92400e]">
          <Link href="/builder" className="underline">Game Builder</Link> / {tpl.title} Demo
        </div>
        <Link
          href="/builder#create-game"
          className="bg-[#001f3f] text-white font-bold px-4 py-2 rounded-xl text-xs min-h-[38px] inline-flex items-center"
        >
          Customize This Template
        </Link>
      </div>

      <TemplateGamePlayer template={tpl} />
    </div>
  );
}
