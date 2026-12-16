"use client";

import { IconMinus, IconPlus } from "@/components/ui/Icons";
import { MAX_QTY } from "@/store/cart";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  label: string;
  size?: "sm" | "md";
}

export function QuantityStepper({ value, onChange, min = 1, label, size = "md" }: QuantityStepperProps) {
  const h = size === "sm" ? "h-9" : "h-13";
  const w = size === "sm" ? "w-9" : "w-12";
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex ${h} items-stretch border border-cacao/25`}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`grid ${w} place-items-center transition-colors hover:bg-cacao/5 disabled:opacity-30`}
      >
        <IconMinus width={16} height={16} />
        <span className="sr-only">Retirer un</span>
      </button>
      <output
        aria-live="polite"
        className={`grid ${size === "sm" ? "w-8" : "w-12"} place-items-center t-num t-small`}
      >
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(Math.min(MAX_QTY, value + 1))}
        disabled={value >= MAX_QTY}
        className={`grid ${w} place-items-center transition-colors hover:bg-cacao/5 disabled:opacity-30`}
      >
        <IconPlus width={16} height={16} />
        <span className="sr-only">Ajouter un</span>
      </button>
    </div>
  );
}
