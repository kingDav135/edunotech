export default function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Top connected circles (network/atom shape) */}
      <path d="M100 25 C125 25, 145 45, 145 70" stroke="var(--color-brand-dark)" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M145 70 C145 95, 125 115, 100 115" stroke="var(--color-brand-dark)" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M100 115 C75 115, 55 95, 55 70" stroke="var(--color-brand-dark)" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M55 70 C55 45, 75 25, 100 25" stroke="var(--color-brand-dark)" strokeWidth="8" strokeLinecap="round" fill="none" />
      
      <circle cx="100" cy="25" r="12" fill="var(--color-brand-bg)" stroke="var(--color-brand-dark)" strokeWidth="8" />
      <circle cx="145" cy="70" r="12" fill="var(--color-brand-bg)" stroke="var(--color-brand-dark)" strokeWidth="8" />
      <circle cx="55" cy="70" r="12" fill="var(--color-brand-bg)" stroke="var(--color-brand-dark)" strokeWidth="8" />

      {/* Open book / leaves shape */}
      <path d="M100 115 C130 95, 170 100, 190 110 C160 115, 130 125, 100 140 C70 125, 40 115, 10 110 C30 100, 70 95, 100 115 Z" fill="var(--color-brand-accent)" />
      <path d="M100 125 C130 110, 165 115, 180 125 C155 130, 125 135, 100 150 C75 135, 45 130, 20 125 C35 115, 70 110, 100 125 Z" fill="var(--color-brand-dark)" />
    </svg>
  );
}
