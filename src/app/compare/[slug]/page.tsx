import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPARE_PAGES } from "@/data/diyAndServices";

export function generateStaticParams() {
  return Object.keys(COMPARE_PAGES).map((slug) => ({ slug }));
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = COMPARE_PAGES[slug];
  if (!page) notFound();

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-[#001f3f]">{page.title}</h1>
        <p className="text-base text-slate-700">{page.subtitle}</p>
      </div>

      <div className="bg-white rounded-2xl border border-[#e5dec9] overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-[#001f3f] text-white">
              <th className="p-4 font-bold">Capability</th>
              <th className="p-4 font-bold text-[#f5b700]">Nirmaan + Lesson2Play</th>
              <th className="p-4 font-bold">{page.competitorName}</th>
            </tr>
          </thead>
          <tbody>
            {page.rows.map((r) => (
              <tr key={r.feature} className="border-b border-[#e5dec9]">
                <td className="p-4 font-bold text-[#001f3f]">{r.feature}</td>
                <td className="p-4 text-slate-800">{r.nirmaanL2p}</td>
                <td className="p-4 text-slate-600">{r.other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#faf7e8] border border-[#e5dec9] rounded-2xl p-6 space-y-3">
        <p className="text-sm font-medium text-[#001f3f]">{page.takeaway}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/games" className="bg-[#001f3f] text-white font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px] inline-flex items-center">
            Browse Free Labs
          </Link>
          <Link href="/playbooks" className="border border-[#001f3f] text-[#001f3f] font-bold px-5 py-2.5 rounded-xl text-sm min-h-[44px] inline-flex items-center">
            Explore 30 Playbooks
          </Link>
        </div>
      </div>
    </div>
  );
}
