import { ButtonLink } from "./Button";
import { FactList } from "./FactList";
import { Lede, Section } from "./Section";

const facts = [
  {
    label: "실습 장비",
    value: "WDAQ3 EDU 보드로 센서 연결과 데이터 수집을 손으로 익힙니다",
  },
  {
    label: "배우는 내용",
    value: "엣지 데이터 수집, 실시간 모니터링, 생성형 AI 활용",
  },
  {
    label: "운영 실적",
    value: "2026년 7월 충남테크노파크에서 2일 과정 운영",
  },
];

export function Education() {
  return (
    <Section
      id="edu"
      tone="navy"
      className="grid items-start gap-[clamp(1.75rem,5vw,4.5rem)] md:grid-cols-2"
    >
      <div>
        <h2 className="text-title">WDAQ3 EDU Kit · AI 개발 교육</h2>
        <Lede className="text-mist">
          현장에서 쓰는 것과 같은 계열의 센서 보드로, 데이터 수집부터 생성형 AI
          활용까지 직접 해 보는 교육입니다. 기관과 기업 단위로 과정을 엽니다.
        </Lede>
        <ButtonLink href="/education" variant="light" className="mt-7">
          교육 과정 보기
        </ButtonLink>
      </div>
      <FactList items={facts} dark />
    </Section>
  );
}
