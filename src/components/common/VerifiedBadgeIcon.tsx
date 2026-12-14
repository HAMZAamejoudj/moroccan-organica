import React from "react";

interface VerifiedBadgeIconProps {
  className?: string;
}

/**
 * Green scalloped verified badge with a white checkmark.
 */
export function VerifiedBadgeIcon({ className = "w-6 h-6" }: VerifiedBadgeIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5l2.36 1.54 2.78-.34 1.38 2.46 2.66.9.16 2.8 1.94 2.02-1.08 2.6.82 2.68-2.08 1.88-.34 2.78-2.7.74-1.56 2.34-2.74-.54L12 22.5l-2.56 1.12-1.56-2.34-2.7-.74-.34-2.78-2.08-1.88.82-2.68-1.08-2.6 1.94-2.02.16-2.8 2.66-.9 1.38-2.46 2.78.34L12 1.5z"
        fill="#00C853"
      />
      <path
        d="M8.5 12.2l2.3 2.3 4.8-4.8"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
