export function SampleBadge({ label = "Sample" }: { label?: string }) {
  return <span className="sample-tag">{label}</span>;
}
