import { LegalOutline } from "@/components/LegalOutline";

export default function ShippingPolicyPage() {
  return (
    <LegalOutline
      title="Shipping Policy"
      sections={[
        { heading: "Hardcopy cards", note: "Shipping for printed card sets is Open." },
        { heading: "Delivery area and time", note: "Lawyer to draft." },
        { heading: "Contact", note: "See Contact." },
      ]}
    />
  );
}
