import React from "react";

interface StampCheckIconProps {
  className?: string;
}

/**
 * Green circle checkmark icon with lime ring and crisp dark outline.
 */
export function StampCheckIcon({ className = "w-6 h-6" }: StampCheckIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer lime ring */}
      <circle
        cx="12"
        cy="12"
        r="10.2"
        fill="#A3E635"
        stroke="#111827"
        strokeWidth="1.4"
      />
      {/* Inner green circle */}
      <circle
        cx="12"
        cy="12"
        r="7.8"
        fill="#339D35"
        stroke="#111827"
        strokeWidth="1.2"
      />
      {/* Bold lime-cream checkmark with dark outline */}
      <path
        d="M8.4 12.2l2.3 2.3 4.9-4.9"
        stroke="#111827"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.4 12.2l2.3 2.3 4.9-4.9"
        stroke="#D9F99D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
