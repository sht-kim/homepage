import Image from "next/image";
import { cn } from "@/lib/cn";
import { egIconModels, platformParts } from "@/lib/products";
import { ButtonLink } from "./Button";
import { Lede, Section } from "./Section";

export function Products() {
  return (
    <Section id="products" tone="field">
      <h2 className="text-title">대표 제품</h2>
      <Lede>
        센서와 엣지 게이트웨이, 대시보드가 하나의 플랫폼으로 이어집니다. 필요한
        만큼 골라 시작하고 그대로 넓힙니다.
      </Lede>

      <h3 className="mt-12 text-subtitle">WDAQ-X 무선 멀티센서 플랫폼</h3>
      <PlatformFlow />

      <h3 className="mt-[72px] text-subtitle">EG-Icon 엣지 게이트웨이</h3>
      <ModelCards />

      <div className="mt-10">
        <ButtonLink href="/products" variant="outline">
          제품 사양 자세히 보기
        </ButtonLink>
      </div>
    </Section>
  );
}

export function PlatformFlow() {
  return (
    <ol className="mt-7 grid overflow-hidden rounded-[20px] bg-paper lg:grid-cols-3">
      {platformParts.map((part, i) => (
        <li
          key={part.name}
          className={cn(
            "relative px-7 py-[26px]",
            i > 0 && "border-t border-line lg:border-t-0 lg:border-l",
            // 다음 단계를 가리키는 화살촉
            i < platformParts.length - 1 &&
              "after:absolute after:top-1/2 after:-right-2 after:z-10 after:hidden after:size-4 after:-translate-y-1/2 after:rotate-45 after:border-t after:border-r after:border-line after:bg-paper lg:after:block"
          )}
        >
          <b className="mb-1.5 block text-[19px]">{part.name}</b>
          <span className="text-[15.5px] text-soft">{part.description}</span>
        </li>
      ))}
    </ol>
  );
}

export function ModelCards({ showFit = false }: { showFit?: boolean }) {
  return (
    <div className="mt-7 grid gap-5 md:grid-cols-3">
      {egIconModels.map((m) => (
        <article
          key={m.version}
          className={cn(
            "flex flex-col overflow-hidden rounded-[20px] bg-paper",
            m.current && "outline-2 -outline-offset-2 outline-navy"
          )}
        >
          <Image
            src={m.image}
            alt={m.alt}
            width={m.width}
            height={m.height}
            sizes="(min-width: 1240px) 374px, (min-width: 768px) 31vw, 92vw"
            className="aspect-[1.5] w-full bg-photo object-contain"
          />
          <div className="flex flex-1 flex-col gap-1.5 px-[22px] pt-5 pb-6">
            <h4 className="flex items-center gap-2.5 font-en text-[22px] font-bold">
              {m.version}
              {m.current && (
                <span className="rounded-full bg-navy px-2.5 py-1 font-sans text-[13px] leading-none tracking-normal text-white">
                  현행 모델
                </span>
              )}
            </h4>
            <p className="text-[15.5px] text-soft">{m.summary}</p>
            {showFit ? (
              <p className="mt-2 text-[15.5px] font-semibold">{m.fit}</p>
            ) : (
              <dl className="mt-2.5 grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-1 text-[14.5px]">
                {m.highlights.map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="text-soft">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
