import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Contact } from "@/components/Contact";
import { FactList } from "@/components/FactList";
import { PageIntro } from "@/components/PageIntro";
import { Lede, Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "교육 | WDAQ3 EDU Kit · AI 개발 교육",
  description:
    "WDAQ3 EDU 보드로 센서 연결, 데이터 수집, 실시간 모니터링, 생성형 AI 활용까지 직접 실습하는 기관·기업 대상 교육 과정입니다.",
};

const topics = [
  {
    title: "엣지 데이터 수집",
    body: "WDAQ3 EDU 보드에 센서를 연결하고, 신호가 데이터로 바뀌는 과정을 직접 확인합니다.",
  },
  {
    title: "실시간 모니터링",
    body: "모은 데이터를 화면에 띄우고, 값이 달라지는 순간을 읽는 법을 익힙니다.",
  },
  {
    title: "생성형 AI 활용",
    body: "생성형 AI의 도움을 받아 수집한 데이터를 다루는 프로그램을 만들어 봅니다.",
  },
];

const record = [
  { label: "과정", value: "생성형 AI 개발자 교육" },
  { label: "시기", value: "2026년 7월, 2일 과정" },
  { label: "장소", value: "충남테크노파크" },
];

const prepare = [
  { label: "대상과 인원", value: "누가, 몇 명이 듣는지" },
  { label: "경험 수준", value: "프로그래밍이나 센서를 다뤄 본 적이 있는지" },
  { label: "시기와 장소", value: "희망하는 날짜와 교육 공간" },
];

export default function EducationPage() {
  return (
    <>
      <PageIntro
        title="센서 연결부터 AI 활용까지, 손으로 해 보는 교육"
        lede="WDAQ3 EDU Kit은 현장에서 쓰는 것과 같은 계열의 센서 보드입니다. 이 보드로 데이터 수집부터 생성형 AI 활용까지 실습합니다. 기관과 기업 단위로 과정을 엽니다."
      >
        <ButtonLink href="#contact">교육 신청하기</ButtonLink>
      </PageIntro>

      <Section>
        <h2 className="text-title">배우는 순서</h2>
        <Lede>앞 단계에서 만든 데이터를 다음 단계에서 그대로 씁니다.</Lede>
        <ol className="mt-11 grid gap-x-[clamp(1.25rem,3vw,2.5rem)] gap-y-9 md:grid-cols-3">
          {topics.map((t, i) => (
            <li key={t.title} className="border-t-[3px] border-ink pt-[22px]">
              <h3 className="text-[22px]">
                <span className="mr-2.5 font-en">{i + 1}</span>
                {t.title}
              </h3>
              <p className="mt-3 text-base text-soft">{t.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        tone="field"
        className="grid items-start gap-x-[clamp(1.75rem,5vw,4.5rem)] gap-y-14 md:grid-cols-2"
      >
        <div>
          <h2 className="mb-6 text-subtitle">운영한 과정</h2>
          <FactList items={record} />
        </div>
        <div>
          <h2 className="mb-6 text-subtitle">신청할 때 알려 주세요</h2>
          <FactList items={prepare} />
        </div>
      </Section>

      <Contact defaultType="교육 신청" />
    </>
  );
}
