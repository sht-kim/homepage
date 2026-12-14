import { site } from "@/lib/site";
import { FactList } from "./FactList";
import { Lede, Section } from "./Section";

const facts = [
  { label: "하는 일", value: "산업용 센서, 엣지 게이트웨이, 모니터링 플랫폼, 맞춤 개발, 교육" },
  { label: "거점", value: "충남테크노파크 번영관 입주" },
  { label: "주소", value: site.address },
];

export function Company() {
  return (
    <Section
      id="company"
      className="grid items-start gap-[clamp(1.75rem,5vw,4.5rem)] md:grid-cols-2"
    >
      <div>
        <h2 className="text-title">설계부터 대시보드까지 한 팀이 맡습니다</h2>
        <Lede>
          신호테크놀로지는 하드웨어 설계, 펌웨어, 게이트웨이, 대시보드를 한 팀에서
          만듭니다. 그래서 센서 하나를 바꾸는 일도, 화면 하나를 고치는 일도 같은
          사람들과 이야기하시면 됩니다.
        </Lede>
      </div>
      <FactList items={facts} />
    </Section>
  );
}
