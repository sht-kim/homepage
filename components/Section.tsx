import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Tone = "paper" | "field" | "navy";

const tones: Record<Tone, string> = {
  paper: "bg-paper",
  field: "bg-field",
  navy: "bg-navy text-white",
};

export function Section({
  id,
  tone = "paper",
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  /** 안쪽 컨테이너에 적용된다 */
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("py-[clamp(4rem,9vw,7rem)]", tones[tone])}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}

export function Lede({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("mt-3.5 max-w-[62ch] text-lg", className ?? "text-soft")}>
      {children}
    </p>
  );
}
