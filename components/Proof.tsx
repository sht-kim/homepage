import { FactList } from "./FactList";
import { Section } from "./Section";

const facts = [
  {
    label: "정부 지원사업",
    value: "2026 광융합 시제품제작 지원사업 수행 (한국광기술원)",
  },
  {
    label: "교육",
    value: "2026년 7월 충남테크노파크에서 생성형 AI 개발자 교육 운영",
  },
  { label: "고객 업종", value: "디스플레이·반도체 공정, 장비사, 공공·환경" },
];

export function Proof() {
  return (
    <Section
      id="proof"
      tone="field"
      className="grid items-center gap-[clamp(1.75rem,5vw,4.5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <h2 className="tracking-normal!">
        <span className="block font-en text-[clamp(5.25rem,13vw,9.375rem)] leading-[0.9] font-bold tracking-[-0.04em]">
          300+
        </span>
        <span className="mt-4 block text-[19px] leading-normal font-semibold">
          삼성디스플레이 라인에 납품한 센서와 WDAQ
        </span>
      </h2>
      <div>
        <FactList items={facts} />
        <p className="mt-4 text-[13.5px] text-soft">
          삼성디스플레이 외 사례는 업종으로만 소개합니다.
        </p>
      </div>
    </Section>
  );
}
