/**
 * Logo Ivoryblue : une fève stylisée (ivoire et bleu) et le nom en Bodoni.
 * La fève est coupée par la courbe qui sépare ses deux cotylédons.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 34" className={className} aria-hidden>
      <ellipse cx="12" cy="17" rx="10" ry="15.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M12 1.6C7.5 7 7.4 12.2 12 17s4.4 10.2 0 15.4"
        fill="none"
        stroke="var(--logo-accent, var(--color-ivoryblue))"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-7 w-auto" />
      <span className="font-display text-[1.65rem] leading-none tracking-[-0.01em]">Ivoryblue</span>
    </span>
  );
}
