"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  variant?: "primary" | "outline" | "dark";
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  icon?: boolean;
  title?: string;
};

const base =
  "group relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 font-display text-[0.76rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-gold text-ink hover:bg-white",
  outline: "border border-white/25 text-white hover:border-gold hover:text-gold",
  dark: "bg-ink text-white hover:bg-white hover:text-ink",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  external,
  type = "button",
  disabled,
  icon = true,
  title,
}: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        title={title}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} title={title}>
      {content}
    </button>
  );
}
