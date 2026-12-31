import { LegalOutline } from "@/components/LegalOutline";

export default function PrivacyPage() {
  return (
    <LegalOutline
      title="Privacy"
      sections={[
        { heading: "Who we are and contact", note: "Working title site for families. Contact placeholders are on the Contact page." },
        { heading: "What data we collect from parents and children", note: "This build stores parent name, email, mobile, child first name, stage, planner, journal and notes in the browser." },
        { heading: "Why", note: "To run the family planner and the 16 sections." },
        { heading: "Parental consent", note: "A labelled placeholder is shown at sign-up. The method is Open." },
        { heading: "Children's data", note: "Children use the site through a parent account." },
        { heading: "No tracking or targeted ads", note: "This site uses no analytics and no advertising scripts." },
        { heading: "Storage and retention", note: "Local browser storage key nirmaan_site_state_v1. Parents can clear it in Settings." },
        { heading: "Sharing", note: "Friends Circle sample groups stay on this device in this build." },
        { heading: "Parents' rights", note: "Access, correction, deletion and withdraw consent are listed here for the lawyer to complete." },
        { heading: "Security", note: "Lawyer to draft." },
        { heading: "Cookies and local storage", note: "Only essential local storage is used. No non-essential cookies." },
        { heading: "Grievance contact", note: "See Contact." },
        { heading: "Changes", note: "Lawyer to draft." },
        { heading: "Date", note: "Outline prepared 31 December 2026." },
      ]}
    />
  );
}
