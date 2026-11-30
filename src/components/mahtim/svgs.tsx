"use client";

import React from "react";

interface IconProps {
  className?: string;
}

export function MahtimLogoMark({ className = "w-9 h-9" }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mahtim Inc. Ltd. Monogram"
    >
      <rect width="40" height="40" rx="10" fill="#090A0F" />
      <path
        d="M9.5 27.5V13.5L16.5 22L23.5 13.5V27.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29 14.5V27.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="29" cy="10.25" r="2" fill="#D91B1B" />
    </svg>
  );
}

export function StudioMicrophoneIcon({ className = "w-24 h-24" }: IconProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Revolving Condenser Microphone"
    >
      <circle
        cx="60"
        cy="48"
        r="46"
        stroke="#D91B1B"
        strokeOpacity="0.4"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />
      <circle
        cx="60"
        cy="48"
        r="36"
        stroke="#090A0F"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <rect
        x="42"
        y="14"
        width="36"
        height="58"
        rx="18"
        fill="#F4F4F5"
        stroke="#090A0F"
        strokeOpacity="0.85"
        strokeWidth="1.75"
      />
      <line x1="46" y1="26" x2="74" y2="26" stroke="#090A0F" strokeWidth="1.75" strokeLinecap="round" strokeOpacity="0.55" />
      <line x1="44" y1="34" x2="76" y2="34" stroke="#090A0F" strokeWidth="1.75" strokeLinecap="round" strokeOpacity="0.55" />
      <line x1="44" y1="42" x2="76" y2="42" stroke="#090A0F" strokeWidth="1.75" strokeLinecap="round" strokeOpacity="0.55" />
      <line x1="46" y1="50" x2="74" y2="50" stroke="#090A0F" strokeWidth="1.75" strokeLinecap="round" strokeOpacity="0.55" />
      <rect x="40" y="55" width="40" height="4" rx="2" fill="#D91B1B" />
      <path
        d="M31 46V52C31 68.0163 43.9837 81 60 81C76.0163 81 89 68.0163 89 52V46"
        stroke="#D91B1B"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line x1="60" y1="81" x2="60" y2="103" stroke="#090A0F" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 105H80" stroke="#D91B1B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="31" cy="46" r="3" fill="#D91B1B" />
      <circle cx="89" cy="46" r="3" fill="#090A0F" />
    </svg>
  );
}
