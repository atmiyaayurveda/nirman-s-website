import Link from "next/link";
import { DocumentTitle } from "@/components/DocumentTitle";

export default function NotFound() {
  return (
    <div className="wrap py-20 space-y-4">
      <DocumentTitle title="Page not found" />
      <h1 className="text-4xl">Page not found</h1>
      <p className="text-[var(--brown)]">That page is not on this site.</p>
      <div className="flex gap-3">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/learning-content" className="btn btn-secondary">All Sections</Link>
      </div>
    </div>
  );
}
