import { customScopes, customSteps } from "@/lib/custom";
import { ButtonLink } from "./Button";
import { Lede, Section } from "./Section";

export function CustomDev() {
  return (
    <Section id="custom">
      <h2 className="text-title">플랫폼으로 안 되는 부분은 직접 만듭니다</h2>
      <Lede>
        우리 라인에 맞는 센서가 없거나, 장비 신호를 PLC로 가져와야 하거나, 검사
        시간을 줄여야 할 때. 회로 설계부터 펌웨어, 통신, 소프트웨어까지 한 팀이
        맡아 개발합니다.
      </Lede>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {customScopes.map((s) => (
          <li key={s.name} className="rounded-2xl border border-line p-[22px]">
            <b className="mb-1.5 block text-lg">{s.name}</b>
            <span className="block text-[15px] text-soft">{s.summary}</span>
          </li>
        ))}
      </ul>
      <StepList />
      <ButtonLink href="/custom" variant="outline" className="mt-10">
        맞춤 개발 자세히 보기
      </ButtonLink>
    </Section>
  );
}

export function StepList() {
  return (
    <ol className="mt-12 grid gap-y-[18px] lg:grid-cols-5">
      {customSteps.map((s, i) => (
        <li
          key={s.name}
          className="relative grid grid-cols-[40px_1fr] items-start gap-x-3.5 lg:block lg:pr-4"
        >
          {i < customSteps.length - 1 && (
            <span
              aria-hidden
              className="absolute top-5 right-0 left-10 hidden h-0.5 bg-line lg:block"
            />
          )}
          <span
            aria-hidden
            className="relative grid size-10 place-items-center rounded-full bg-ink font-en font-bold text-white lg:mb-3.5"
          >
            {i + 1}
          </span>
          <div>
            <b className="block">{s.name}</b>
            <span className="block text-[14.5px] text-soft">{s.summary}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
