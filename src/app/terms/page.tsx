import { LegalOutline } from "@/components/LegalOutline";

export default function TermsPage() {
  return (
    <LegalOutline
      title="Terms"
      sections={[
        { heading: "Acceptance", note: "Lawyer to draft." },
        { heading: "Parent accounts", note: "Parents create and manage accounts." },
        { heading: "Acceptable use", note: "Lawyer to draft." },
        { heading: "Content ownership and originality", note: "Site content is intended to be original." },
        { heading: "Paid cards, downloads and orders", note: "Pricing and payment are Open. No payment is taken yet." },
        { heading: "Friends Circle rules", note: "Parents create groups. Suggested safety rules are marked for confirmation." },
        { heading: "Health content disclaimer", note: "General wellness education. Not a substitute for medical advice." },
        { heading: "Limitation", note: "Lawyer to draft." },
        { heading: "Changes", note: "Lawyer to draft." },
        { heading: "Contact", note: "See Contact." },
      ]}
    />
  );
}
