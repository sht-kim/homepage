import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "light";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full border-2 px-[22px] font-bold text-base transition-colors";

const variants: Record<Variant, string> = {
  primary: "border-navy bg-navy text-white hover:border-navy-light hover:bg-navy-light",
  outline: "border-ink text-ink hover:bg-ink hover:text-white",
  light: "border-white bg-white text-navy hover:border-mist hover:bg-mist",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function ButtonLink({
  href,
  variant,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
