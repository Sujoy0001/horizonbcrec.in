import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

type ActionButtonProps = ButtonProps & {
  variant: "rounded" | "box";
};

function ActionButton({
  variant,
  children,
  href,
  disabled = false,
  onClick,
}: ActionButtonProps) {
  const shape = variant === "rounded" ? "rounded-full" : "rounded-none";
  const isDisabled = disabled || (!href && !onClick);
  const className = `inline-flex min-h-12 items-center justify-center border-2 border-primary bg-secondary px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:-translate-y-0.5 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:hover:translate-y-0 ${shape}`;

  if (isDisabled) {
    return (
      <button type="button" disabled className={className}>
        {children}
      </button>
    );
  }

  if (href?.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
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
