import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "light" | "outline-light";

const base =
  "group/btn relative inline-flex h-13 items-center justify-center overflow-hidden px-8 t-label whitespace-nowrap transition-colors duration-500 ease-[var(--ease-silk)] disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, { root: string; fill: string; hoverText: string }> = {
  solid: {
    root: "bg-cacao text-ivory",
    fill: "bg-ganache",
    hoverText: "text-gold-pale",
  },
  outline: {
    root: "border border-cacao/70 text-cacao",
    fill: "bg-cacao",
    hoverText: "text-ivory",
  },
  light: {
    root: "bg-ivory text-cacao",
    fill: "bg-gold-pale",
    hoverText: "text-ganache",
  },
  "outline-light": {
    root: "border border-ivory/50 text-ivory",
    fill: "bg-ivory",
    hoverText: "text-cacao",
  },
};

function Inner({ children, variant }: { children: ReactNode; variant: Variant }) {
  const v = variants[variant];
  return (
    <>
      {/* Rideau qui monte au survol */}
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] ${v.fill} transition-transform duration-700 ease-[var(--ease-curtain)] group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0`}
      />
      {/* Le libellé roule vers le haut et laisse place à son double */}
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-700 ease-[var(--ease-curtain)] group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className={`absolute inset-0 block translate-y-full ${v.hoverText} transition-transform duration-700 ease-[var(--ease-curtain)] group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0`}
        >
          {children}
        </span>
      </span>
    </>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; className?: string };

export function ButtonLink({ variant = "solid", className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={`${base} ${variants[variant].root} ${className}`}>
      <Inner variant={variant}>{children as ReactNode}</Inner>
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant = "solid", className = "", children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} {...props} className={`${base} ${variants[variant].root} ${className}`}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  );
}

/** Lien texte discret dont le soulignement se trace au survol. */
export function TextLink({ className = "", children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link {...props} className={`t-label link-draw inline-block ${className}`}>
      {children}
    </Link>
  );
}
