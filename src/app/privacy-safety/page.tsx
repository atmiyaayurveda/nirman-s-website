import { PageShell } from "@/components/PageShell";

export default function PrivacySafetyPage() {
  return (
    <PageShell title="Privacy & Safety" tagline="Plain language for parents.">
      <div className="card p-5 space-y-2">
        <p>Parents manage accounts. Children do not create public profiles.</p>
        <p>This site does not track children and does not show ads.</p>
        <p>Planner, journal and notes stay in the browser in this build.</p>
        <p>Friends Circle groups are created only by parents.</p>
        <p>Needs lawyer review before launch.</p>
      </div>
    </PageShell>
  );
}
