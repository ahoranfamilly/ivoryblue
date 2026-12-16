import { useId, type ComponentProps, type ReactNode } from "react";

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: (props: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string }) => ReactNode;
}

/** Champ de formulaire : libellé, message d'aide et erreur reliés au contrôle pour les lecteurs d'écran. */
export function Field({ label, error, hint, className = "", children }: FieldProps) {
  const id = useId();
  const describedBy = [hint && `${id}-aide`, error && `${id}-erreur`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="t-small block text-cacao-soft">
        {label}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && !error && (
        <p id={`${id}-aide`} className="t-small mt-1.5 text-cacao-soft/80">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-erreur`} className="t-small mt-1.5 text-[#9a3b25]">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClass =
  "mt-1.5 block w-full border-b border-cacao/30 bg-transparent py-2.5 text-base text-cacao outline-none transition-colors placeholder:text-cacao/35 focus:border-cacao aria-[invalid=true]:border-[#9a3b25]";

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}
