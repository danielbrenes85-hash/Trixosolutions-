import React from 'react';

/**
 * Stylized awareness-ribbon mark for the Trixo brand.
 * Placeholder for the official Trixo logo asset — swap the <path> for the real artwork when available.
 */
export default function TrixoMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 21c-1.1 0-2-.9-2-2 0-1.5.45-2.5.95-3.3-2.4-1-3.95-3.15-3.95-5.7C7 6.3 9.1 3.3 12 2c2.9 1.3 5 4.3 5 7.9 0 2.6-1.55 4.75-3.95 5.7.5.8.95 1.8.95 3.4 0 1.1-.9 2-2 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
