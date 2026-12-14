import Link from "next/link";
import { Lede, Section } from "./Section";

const problems = [
  {
    title: "설비 이상을 아직 사람이 순찰로 찾고 있다면",
    answer:
      "무선 진동·열화상 센서를 설비에 붙이면 배선 공사 없이 상태를 상시 감시합니다. 이상 징후는 대시보드에서 바로 확인합니다.",
    link: { label: "WDAQ-X 플랫폼 보기", href: "/products#wdaq-x" },
  },
  {
    title: "공정 데이터를 모으려면 서버와 구축 공사부터 필요하다면",
    answer:
      "엣지 게이트웨이가 현장에서 센서 신호를 받아 분석하고, 필요한 결과만 보냅니다. 현장 장비 하나로 시작합니다.",
    link: { label: "EG-Icon 보기", href: "/products#eg-icon" },
  },
  {
    title: "장비는 있는데 다룰 사람이 없다면",
    answer:
      "실제 센서 보드로 데이터 수집부터 AI 활용까지 직접 실습하는 교육 과정을 운영합니다.",
    link: { label: "교육 과정 보기", href: "/education" },
  },
];

export function Problems() {
  return (
    <Section id="problems">
      <h2 className="text-title">이런 현장을 위해 만들었습니다</h2>
      <Lede>
        디스플레이·반도체 공정, 장비사, 공공·환경 현장에서 자주 듣는 세 가지
        고민입니다.
      </Lede>
      <div className="mt-11 grid gap-x-[clamp(1.25rem,3vw,2.5rem)] gap-y-10 md:grid-cols-3">
        {problems.map((p) => (
          <div
            key={p.title}
            className="flex flex-col gap-3 border-t-[3px] border-ink pt-[22px]"
          >
            <h3 className="text-[22px] leading-[1.35]">{p.title}</h3>
            <p className="text-base text-soft">{p.answer}</p>
            <Link
              href={p.link.href}
              className="mt-auto self-start py-2 text-[15.5px] font-bold text-link hover:underline"
            >
              {p.link.label}
            </Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
