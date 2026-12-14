import Image from "next/image";
import { ButtonLink } from "./Button";
import { Container } from "./Container";
import { Lede } from "./Section";

export function Hero() {
  return (
    <section className="bg-field pt-[clamp(2.5rem,6vw,4.5rem)] pb-[clamp(3rem,7vw,5.5rem)]">
      <Container className="grid items-center gap-[clamp(1.5rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h1 className="text-display leading-[1.16]!">
            <span className="block">
              센서부터 <span className="whitespace-nowrap">엣지 AI,</span>{" "}
              대시보드까지.
            </span>
            <span className="block">
              하나의 플랫폼, <span className="font-en">WDAQ</span>
            </span>
          </h1>
          <Lede>
            진동·열화상·UV 센서와 EG-Icon 엣지 게이트웨이, 웹 대시보드를 하나로
            묶은 <span className="whitespace-nowrap">WDAQ-X</span> 플랫폼입니다. 현장에 맞지 않는 부분은 직접 개발하고, 운영
            인력은 WDAQ3 교육 과정으로 함께 키웁니다.
          </Lede>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="#contact">도입 상담 신청</ButtonLink>
            <ButtonLink href="/products" variant="outline">
              제품 보기
            </ButtonLink>
          </div>
          <p className="mt-8 flex items-center gap-3 border-t border-line pt-5 text-[15px] text-soft">
            <b className="font-en text-3xl leading-none text-ink">300+</b>
            센서와 WDAQ를 삼성디스플레이 라인에 300대 이상 납품했습니다
          </p>
        </div>
        <SignalStage />
      </Container>
    </section>
  );
}

const signalStarts = [
  { name: "진동", sub: "설비 상태", y: 118 },
  { name: "열화상", sub: "온도 분포", y: 222 },
  { name: "UV 조도", sub: "경화 품질", y: 326 },
];

function SignalStage() {
  return (
    <div className="signal-stage relative rounded-[20px] bg-photo">
      {/* 사진은 아래 SVG의 640×440 좌표계에서 (250, 96) 위치, 380×245 크기에 놓인다 */}
      <Image
        src="/products/eg-icon-v3-0.png"
        alt=""
        width={1558}
        height={1006}
        preload
        sizes="(min-width: 1024px) 380px, 60vw"
        className="absolute left-[39.06%] top-[21.8%] h-auto w-[59.4%]"
      />
      <svg
        viewBox="0 0 640 440"
        role="img"
        aria-label="진동, 열화상, UV 센서 신호가 EG-Icon 엣지 게이트웨이로 들어가 웹 대시보드로 나가는 흐름"
        className="relative block h-auto w-full"
      >
        {signalStarts.map((s) => (
          <g key={s.name}>
            <text className="name" x="24" y={s.y - 4}>
              {s.name}
            </text>
            <text className="caption sub" x="24" y={s.y + 16}>
              {s.sub}
            </text>
            <circle cx="96" cy={s.y} r="4" fill="var(--color-signal)" />
          </g>
        ))}
        <path
          className="signal"
          d="M96 118 L103.4 119.1 L110.8 119.1 L118.2 118.6 L125.6 120.5 L133 124.5 L140.4 127 L147.8 122 L155.2 126.1 L162.6 131.4 L170 136.5 L177.4 132.5 L184.8 131 L192.2 142.1 L199.6 145.9 L207 147 L214.4 141.8 L221.8 151.1 L229.2 159.8 L236.6 159 L244 158.1 L251.4 159.8 L258.8 170.7 L266.2 170.5 L273.6 169.3 L281 170.2 L288.4 174.5 L295.8 177 L303.2 175 L310.6 175.6 L318 176"
        />
        <path
          className="signal signal-2"
          d="M96 222 L107.1 222.4 L118.2 223.2 L129.3 224.1 L140.4 224.3 L151.5 223.4 L162.6 221 L173.7 217.4 L184.8 213.4 L195.9 209.7 L207 207.2 L218.1 206.1 L229.2 206.5 L240.3 207.9 L251.4 209.6 L262.5 210.7 L273.6 210.9 L284.7 210.1 L295.8 208.5 L306.9 207 L318 206"
        />
        <path
          className="signal signal-3"
          d="M96 326 H123.8 V322.2 H151.5 V306.2 H179.2 V293.2 H207 V284 H234.8 V267.3 H262.5 V250.8 H290.2 V242.5 H318 V238"
        />
        <path className="signal-out" d="M440 330 V389 H484" />
        <rect x="488" y="368" width="136" height="42" rx="8" fill="var(--color-navy)" />
        <text className="screen-label" x="556" y="395" textAnchor="middle">
          웹 대시보드
        </text>
        <text className="caption" x="440" y="80" textAnchor="middle">
          EG-Icon v3.0 엣지 게이트웨이
        </text>
      </svg>
    </div>
  );
}
