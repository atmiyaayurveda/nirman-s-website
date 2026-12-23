import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#001f3f]">Child Safety &amp; Privacy Policy</h1>
      <div className="bg-white rounded-2xl border border-[#e5dec9] p-6 space-y-4 text-sm text-slate-800 leading-relaxed">
        <p>
          <strong>Parent-Managed Accounts:</strong> Nirmaan&apos;s Website is built for children from Playgroup to 10th Standard under parent supervision. Parents create and manage family accounts and child stage profiles.
        </p>
        <p>
          <strong>Student Class Links Without Accounts:</strong> Teachers and parents can share direct Playbook chapter links or Game Builder student links so learners practice without creating personal accounts or sharing emails.
        </p>
        <p>
          <strong>Local Session Storage:</strong> In this local build, planner tasks, journals, notes, and custom games are stored only in your browser&apos;s local storage and can be cleared at any time in{" "}
          <Link href="/settings" className="font-bold text-[#92400e] underline">Account Settings</Link>.
        </p>
      </div>
    </div>
  );
}
