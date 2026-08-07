export function Logo({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <defs>
          <linearGradient id="sonda-mark" x1="0" y1="0" x2="32" y2="32">
            <stop offset="0%" stopColor="oklch(0.66 0.18 253)" />
            <stop offset="100%" stopColor="oklch(0.78 0.15 214)" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="14" stroke="url(#sonda-mark)" strokeWidth="1.6" opacity="0.5" />
        <circle cx="16" cy="16" r="8" stroke="url(#sonda-mark)" strokeWidth="1.6" opacity="0.8" />
        <circle cx="16" cy="16" r="3" fill="url(#sonda-mark)" />
      </svg>
    </span>
  );
}
