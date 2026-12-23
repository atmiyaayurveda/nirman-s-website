import React from "react";

export function SubjectArtwork({ subject, label }: { subject: string; label?: string }) {
  const s = subject.toLowerCase();

  return (
    <svg
      viewBox="0 0 320 120"
      className="w-full h-28 rounded-xl border border-[#e5dec9] bg-[#001f3f]"
      role="img"
      aria-label={label || `${subject} visual preview`}
    >
      {/* Subtle horizon band */}
      <rect x="0" y="92" width="320" height="28" fill="#00142b" />

      {s.includes("physics") && (
        <>
          <circle cx="90" cy="56" r="24" fill="none" stroke="#f5b700" strokeWidth="3" />
          <ellipse cx="90" cy="56" rx="44" ry="14" fill="none" stroke="#93c5fd" strokeWidth="2" transform="rotate(-22 90 56)" />
          <ellipse cx="90" cy="56" rx="44" ry="14" fill="none" stroke="#93c5fd" strokeWidth="2" transform="rotate(22 90 56)" />
          <circle cx="90" cy="56" r="6" fill="#f5b700" />
          <polyline points="175,68 210,36 245,68 280,36" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}

      {s.includes("chemistry") && (
        <>
          <polygon points="105,30 135,30 155,86 85,86" fill="#1e3a8a" stroke="#f5b700" strokeWidth="3" />
          <polygon points="94,65 146,65 155,86 85,86" fill="#f5b700" fillOpacity="0.85" />
          <circle cx="115" cy="50" r="4" fill="#fde047" />
          <circle cx="126" cy="40" r="3" fill="#fde047" />
          <circle cx="220" cy="58" r="18" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
          <circle cx="252" cy="48" r="12" fill="#f5b700" />
          <line x1="234" y1="53" x2="242" y2="50" stroke="#ffffff" strokeWidth="3" />
        </>
      )}

      {s.includes("biology") && (
        <>
          <ellipse cx="115" cy="56" rx="46" ry="26" fill="#064e3b" stroke="#34d399" strokeWidth="3" />
          <circle cx="105" cy="56" r="12" fill="#f5b700" />
          <ellipse cx="135" cy="48" rx="8" ry="4" fill="#a7f3d0" />
          <path d="M210,25 Q245,45 210,65 Q175,85 210,98" fill="none" stroke="#f5b700" strokeWidth="3.5" />
          <path d="M245,25 Q210,45 245,65 Q280,85 245,98" fill="none" stroke="#93c5fd" strokeWidth="3.5" />
          <line x1="213" y1="40" x2="242" y2="40" stroke="#ffffff" strokeWidth="2" />
          <line x1="213" y1="70" x2="242" y2="70" stroke="#ffffff" strokeWidth="2" />
        </>
      )}

      {s.includes("engineering") && (
        <>
          <polyline points="55,84 95,42 135,84 175,42 215,84 255,42 275,84" fill="none" stroke="#f5b700" strokeWidth="3.5" />
          <line x1="55" y1="84" x2="275" y2="84" stroke="#93c5fd" strokeWidth="4" />
          <line x1="95" y1="42" x2="255" y2="42" stroke="#93c5fd" strokeWidth="3" />
          <circle cx="95" cy="42" r="4" fill="#ffffff" />
          <circle cx="175" cy="42" r="4" fill="#ffffff" />
          <circle cx="255" cy="42" r="4" fill="#ffffff" />
        </>
      )}

      {s.includes("math") && (
        <>
          <polygon points="75,82 135,28 135,82" fill="#f5b700" fillOpacity="0.25" stroke="#f5b700" strokeWidth="3" />
          <rect x="123" y="70" width="12" height="12" fill="none" stroke="#ffffff" strokeWidth="2" />
          <polyline points="175,80 205,68 235,44 268,26" fill="none" stroke="#34d399" strokeWidth="3.5" />
          <circle cx="205" cy="68" r="4" fill="#ffffff" />
          <circle cx="235" cy="44" r="4" fill="#ffffff" />
          <circle cx="268" cy="26" r="4" fill="#f5b700" />
        </>
      )}

      {(s.includes("phonics") || s.includes("finance") || s.includes("economics")) && (
        <>
          <rect x="64" y="34" width="44" height="44" rx="8" fill="#f5b700" />
          <rect x="122" y="34" width="44" height="44" rx="8" fill="#fffff0" />
          <rect x="180" y="34" width="44" height="44" rx="8" fill="#93c5fd" />
          <text x="86" y="63" textAnchor="middle" fill="#001f3f" fontWeight="bold" fontSize="20">A</text>
          <text x="144" y="63" textAnchor="middle" fill="#001f3f" fontWeight="bold" fontSize="20">B</text>
          <text x="202" y="63" textAnchor="middle" fill="#001f3f" fontWeight="bold" fontSize="20">C</text>
          <circle cx="260" cy="56" r="18" fill="none" stroke="#f5b700" strokeWidth="3" />
        </>
      )}

      {(s.includes("history") || s.includes("geography") || s.includes("nature")) && (
        <>
          <polygon points="45,88 100,32 155,88" fill="#1e3a8a" stroke="#f5b700" strokeWidth="2.5" />
          <polygon points="120,88 180,26 240,88" fill="#0f766e" stroke="#a7f3d0" strokeWidth="2.5" />
          <circle cx="264" cy="36" r="14" fill="#f5b700" />
          <path d="M55,88 Q160,72 275,88" fill="none" stroke="#fde047" strokeWidth="2" />
        </>
      )}

      <text x="14" y="110" fill="#f5b700" fontSize="11" fontWeight="bold">
        {subject.toUpperCase()}
      </text>
    </svg>
  );
}
