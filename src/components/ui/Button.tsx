import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/format";

const variants = {
  gold: "bg-gold text-narvya hover:bg-gold-soft",
  solid: "bg-narvya text-ivory hover:bg-forest",
  outline: "border border-narvya text-narvya hover:bg-narvya hover:text-ivory",
  "outline-light": "border border-ivory/80 text-ivory hover:bg-ivory hover:text-narvya",
  ghost: "text-narvya hover:text-forest",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: keyof typeof variants;
  children: ReactNode;
};

export function Button({ href, variant = "solid", className, children, ...props }: Props) {
  const classes = cn(
    "inline-flex items-center justify-center px-7 py-3.5 text-center text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40",
    variants[variant],
    className,
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
