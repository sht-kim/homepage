import { Container } from "./Container";
import { Lede } from "./Section";

export function PageIntro({
  title,
  lede,
  children,
}: {
  title: React.ReactNode;
  lede: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-field pt-[clamp(3rem,7vw,5.5rem)] pb-[clamp(2.5rem,6vw,4.5rem)]">
      <Container>
        <h1 className="max-w-[20em] text-display leading-[1.16]! text-balance">
          {title}
        </h1>
        <Lede>{lede}</Lede>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  );
}
