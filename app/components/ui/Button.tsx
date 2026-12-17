import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  active?: boolean;
  size?: "default" | "sm";
  className?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
};

type ActionButtonProps = ButtonProps & {
  variant: "rounded" | "box";
};

function ActionButton({
  variant,
  children,
  href,
  external = false,
  disabled = false,
  active = false,
  size = "default",
  className: extraClassName = "",
  ariaExpanded,
  ariaControls,
  ariaLabel,
  onClick,
}: ActionButtonProps) {
  const shape = variant === "rounded" ? "rounded-full" : "rounded-none";
  const sizeClasses =
    size === "sm"
      ? "min-h-9 px-3.5 py-1.5 text-xs md:min-h-10 md:px-4 md:py-2 lg:min-h-11 lg:px-5 lg:text-sm"
      : "min-h-12 px-6 py-3 text-sm";
  const colorClasses = active
    ? "bg-primary text-yellow"
    : "bg-secondary text-white hover:bg-primary";
  const isDisabled = disabled || (!href && !onClick);
  const className = `inline-flex items-center justify-center whitespace-nowrap border-2 border-primary font-bold uppercase tracking-[0.12em] transition-colors hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:hover:translate-y-0 ${sizeClasses} ${colorClasses} ${shape} ${extraClassName}`.trim();

  if (isDisabled) {
    return (
      <button
        type="button"
        disabled
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </button>
    );
  }

  if (href?.startsWith("/")) {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </button>
  );
}

export function RoundedButton(props: ButtonProps) {
  return <ActionButton {...props} variant="rounded" />;
}

export function BoxButton(props: ButtonProps) {
  return <ActionButton {...props} variant="box" />;
}
