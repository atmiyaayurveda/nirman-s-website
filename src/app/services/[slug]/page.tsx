import Link from "next/link";
import { notFound } from "next/navigation";
import { B2B_SERVICE_GUIDES } from "@/data/diyAndServices";

export function generateStaticParams() {
  return B2B_SERVICE_GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function ServiceGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = B2B_SERVICE_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 space-y-6">
      <div className="text-xs font-bold text-[#92400e]">
        <Link href="/services" className="underline">Services &amp; Guides</Link> / {guide.title}
      </div>
      <div className="bg-[#001f3f] text-white rounded-2xl p-6 sm:p-8 space-y-2">
        <h1 className="font-display text-3xl font-bold">{guide.title}</h1>
        <p className="text-sm sm:text-base text-slate-200">{guide.summary}</p>
      </div>
      <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#001f3f]">Key Takeaways</h2>
        <ul className="space-y-2.5 list-disc pl-5 text-sm text-slate-800">
          {guide.keyPoints.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <div className="pt-4">
          <Link href="/services" className="bg-[#f5b700] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px] inline-flex items-center">
            Request Project Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
