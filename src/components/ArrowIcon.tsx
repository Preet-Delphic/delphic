export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className || 'arrow-icon'}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M19.35 2.63L2.17 8.96c-1.26.55-.83 2.26.62 2.26h11.05c.9 0 1.63.73 1.63 1.63v2.88c0 .9.73 1.63 1.63 1.63h2.88c1.45 0 1.88-1.7.62-2.26l-17.18-6.33c-.87-.38-.87-1.63 0-2.01z"
      />
    </svg>
  );
}

