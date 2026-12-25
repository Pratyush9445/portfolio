export function Monogram({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={size > 60 ? 1.25 : 3.25} className={`monogram ${className}`} aria-hidden="true">
      <path pathLength="1" d="M8 44V5h20a13 13 0 0 1 0 26H17" />
      <path pathLength="1" d="M17 44V14h11a4 4 0 0 1 0 8H17" />
    </svg>
  );
}
