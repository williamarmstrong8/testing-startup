import type { JSX, SVGProps } from 'react';

export function HelixMark(props: SVGProps<SVGSVGElement>): JSX.Element {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5 4c5 4 9 4 14 0M5 12c5 4 9 4 14 0M5 20c5-4 9-4 14 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HelixWordmark(): JSX.Element {
  return (
    <div className="flex items-center gap-2 text-[var(--ds-gray-1000)]">
      <HelixMark />
      <span className="text-heading-16 font-semibold tracking-tight">
        Helix
      </span>
    </div>
  );
}
