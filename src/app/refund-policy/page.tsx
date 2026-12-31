import { LegalOutline } from "@/components/LegalOutline";

export default function RefundPolicyPage() {
  return (
    <LegalOutline
      title="Refund Policy"
      sections={[
        { heading: "Downloads", note: "Paid card downloads are not on sale yet. Pricing is Open." },
        { heading: "Hardcopy orders", note: "Hardcopy ordering is Open." },
        { heading: "Cancellation", note: "Lawyer to draft." },
        { heading: "Contact", note: "See Contact." },
      ]}
    />
  );
}
