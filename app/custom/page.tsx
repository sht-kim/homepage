import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Contact } from "@/components/Contact";
import { StepList } from "@/components/CustomDev";
import { FactList } from "@/components/FactList";
import { PageIntro } from "@/components/PageIntro";
import { Lede, Section } from "@/components/Section";
import { customScopes } from "@/lib/custom";

export const metadata: Metadata = {
  title: "맞춤 개발 | 센서·회로·산업 통신·소프트웨어",
  description:
    "공정 맞춤 센서와 측정 회로, PLC 통신 변환, 검사장비 개선, 현장 소프트웨어까지 한 팀이 설계부터 양산까지 맡아 개발합니다.",
};

const prepare = [
  { label: "측정할 신호", value: "진동, 온도, 전류, 변위처럼 알고 싶은 값" },
  { label: "설치 환경", value: "물, 열, 좁은 공간, 움직이는 축 같은 조건" },
  { label: "연결할 장비", value: "PLC나 검사장비의 제조사와 통신 방식" },
  { label: "수량과 일정", value: "시제품과 양산 수량, 필요한 시점" },
];

export default function CustomPage() {
  return (
    <>
      <PageIntro
        title="플랫폼으로 안 되는 부분은 직접 만듭니다"
        lede="우리 라인에 맞는 센서가 없거나, 장비 신호를 PLC로 가져와야 하거나, 검사 시간을 줄여야 할 때. 회로 설계부터 펌웨어, 통신, 소프트웨어까지 한 팀이 맡아 개발합니다."
      >
        <ButtonLink href="#contact">개발 상담 신청</ButtonLink>
      </PageIntro>

      <Section>
        <h2 className="text-title">이런 일을 맡습니다</h2>
        <div className="mt-10 border-b border-line">
          {customScopes.map((s) => (
            <div
              key={s.name}
              className="grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
            >
              <h3 className="text-[22px]">{s.name}</h3>
              <div>
                <p className="text-lg font-semibold">{s.when}</p>
                <ul className="mt-2.5 list-disc space-y-1 pl-5 text-soft marker:text-signal">
                  {s.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="field">
        <h2 className="text-title">진행 절차</h2>
        <Lede>
          시제품을 고객 설비에서 검증한 다음 양산으로 넘어갑니다. 일정은 설계
          검토 단계에서 제안드립니다.
        </Lede>
        <StepList />
      </Section>

      <Section className="grid items-start gap-[clamp(1.75rem,5vw,4.5rem)] md:grid-cols-2">
        <div>
          <h2 className="text-title">상담 전에 정리해 두시면 좋습니다</h2>
          <Lede>
            아직 정해지지 않은 항목은 비워 두셔도 됩니다. 첫 단계에서 함께
            정리합니다.
          </Lede>
        </div>
        <FactList items={prepare} />
      </Section>

      <Contact defaultType="맞춤 개발 의뢰" />
    </>
  );
}
