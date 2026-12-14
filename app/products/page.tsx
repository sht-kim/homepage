import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { Contact } from "@/components/Contact";
import { PageIntro } from "@/components/PageIntro";
import { ModelCards, PlatformFlow } from "@/components/Products";
import { Lede, Section } from "@/components/Section";
import { egIconModels, egIconSpecs, sensors } from "@/lib/products";

export const metadata: Metadata = {
  title: "제품 | WDAQ-X 플랫폼과 EG-Icon",
  description:
    "진동·열화상·UV 센서와 EG-Icon 엣지 게이트웨이, 웹 대시보드로 구성된 WDAQ-X 무선 멀티센서 플랫폼의 구성과 모델별 사양을 소개합니다.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        title="센서를 붙이고, 게이트웨이를 놓고, 브라우저로 봅니다"
        lede="WDAQ-X는 센서와 엣지 게이트웨이, 웹 대시보드를 함께 공급하는 플랫폼입니다. 설비 한 대에서 시작해 필요한 만큼 넓힐 수 있습니다."
      >
        <ButtonLink href="#wdaq-x">WDAQ-X 플랫폼</ButtonLink>
        <ButtonLink href="#eg-icon" variant="outline">
          EG-Icon 사양
        </ButtonLink>
      </PageIntro>

      <Section id="wdaq-x">
        <h2 className="text-title">WDAQ-X 무선 멀티센서 플랫폼</h2>
        <Lede>
          센서가 보낸 신호를 게이트웨이가 현장에서 받아 분석하고, 결과를 웹
          화면으로 보여 줍니다.
        </Lede>
        <div className="mt-10 rounded-[20px] border border-line [&>ol]:mt-0">
          <PlatformFlow />
        </div>

        <h3 className="mt-[72px] text-subtitle">연결하는 센서</h3>
        <ul className="mt-6 border-b border-line">
          {sensors.map((s) => (
            <li
              key={s.name}
              className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
            >
              <div>
                <h4 className="text-xl">{s.name}</h4>
                {s.model && <p className="mt-1 font-en text-soft">{s.model}</p>}
              </div>
              <div>
                <p>{s.description}</p>
                <p className="mt-2 text-[15.5px] text-soft">
                  보는 것: {s.watches} / 측정 방식: {s.element}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-soft">
          찾는 센서가 없다면{" "}
          <Link href="/custom" className="font-bold text-link hover:underline">
            맞춤 개발
          </Link>
          로 만들 수 있습니다.
        </p>
      </Section>

      <Section id="eg-icon" tone="field">
        <h2 className="text-title">EG-Icon 엣지 게이트웨이</h2>
        <Lede>
          센서 신호를 현장에서 받는 손바닥 크기의 장비입니다. 연결할 센서의
          종류에 따라 모델을 고릅니다.
        </Lede>
        <ModelCards showFit />

        <h3 className="mt-[72px] text-subtitle">모델별 사양</h3>
        <SpecTable />
      </Section>

      <Contact defaultType="엣지 게이트웨이 견적" />
    </>
  );
}

function SpecTable() {
  return (
    <div
      className="mt-6 overflow-x-auto rounded-[20px] bg-paper"
      tabIndex={0}
      role="region"
      aria-label="EG-Icon 모델별 사양표"
    >
      <table className="w-full min-w-[620px] table-fixed text-left text-[15px]">
        <thead>
          <tr>
            <th scope="col" className="w-[22%] px-6 py-4 font-semibold text-soft">
              항목
            </th>
            {egIconModels.map((m) => (
              <th
                key={m.version}
                scope="col"
                className="px-4 py-4 font-en text-lg font-bold"
              >
                {m.version}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {egIconSpecs.map((row) => (
            <tr key={row.label} className="border-t border-line align-top">
              <th scope="row" className="px-6 py-3.5 font-semibold text-soft">
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td key={egIconModels[i].version} className="px-4 py-3.5">
                  {value ?? <span className="text-soft">없음</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
