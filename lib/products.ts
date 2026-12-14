export type EgIconModel = {
  version: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  summary: string;
  /** 어떤 경우에 고르는 모델인지 */
  fit: string;
  highlights: [label: string, value: string][];
  current?: boolean;
};

export const egIconModels: EgIconModel[] = [
  {
    version: "v1.3",
    image: "/products/eg-icon-v1-3.png",
    width: 1540,
    height: 1086,
    alt: "EG-Icon v1.3 본체, 아날로그 입력 단자",
    summary: "아날로그 센서 신호를 안정적으로 모으는 1세대 모델",
    fit: "전압·전류 출력 센서를 여러 개 모아야 할 때",
    highlights: [
      ["아날로그", "16채널 · 12-bit · 500 kSps"],
      ["CPU", "Cortex-A72 쿼드코어"],
      ["통신", "Ethernet · Wi-Fi · USB"],
    ],
  },
  {
    version: "v2.0",
    image: "/products/eg-icon-v2-0.png",
    width: 1572,
    height: 1088,
    alt: "EG-Icon v2.0 본체, RJ45 포트 2개와 디지털 단자",
    summary: "디지털 센서를 통합하고 RJ45로 확장하는 양산 납품 모델",
    fit: "디지털 센서를 10m 넘게 떨어진 곳까지 연결해야 할 때",
    highlights: [
      ["디지털", "I2C · UART · SPI · DI"],
      ["확장", "RJ45 2포트"],
      ["납품", "삼성디스플레이 라인"],
    ],
  },
  {
    version: "v3.0",
    image: "/products/eg-icon-v3-0.png",
    width: 1558,
    height: 1006,
    alt: "EG-Icon v3.0 본체, 아날로그와 디지털 단자",
    summary: "아날로그와 디지털 센서를 한 대로 받는 WDAQ-X 표준 모델",
    fit: "아날로그와 디지털 센서를 함께 쓰거나, 현장에 데이터를 오래 쌓아야 할 때",
    highlights: [
      ["입력", "아날로그 8채널 + 디지털"],
      ["메모리", "8GB · 256GB"],
      ["통신", "Ethernet · Wi-Fi · USB"],
    ],
    current: true,
  },
];

const ANALOG_RANGE = "±10.24V, ±5.12V, 0–5.12V, 0–10.24V";
const NETWORK = "Ethernet, 2.4GHz Wi-Fi, USB 4포트";

/** 출처: 전시회 자료의 모델별 사양표. 값이 null이면 해당 기능이 없다. */
export const egIconSpecs: {
  label: string;
  values: [string | null, string | null, string | null];
}[] = [
  {
    label: "CPU",
    values: [
      "Cortex-A72 쿼드코어 1.5GHz",
      "Cortex-A72 쿼드코어 1.5GHz",
      "Cortex-A72 쿼드코어 1.5GHz",
    ],
  },
  {
    label: "메모리 / 저장 공간",
    values: ["4GB / 16GB", "4GB / 16GB", "8GB / 256GB"],
  },
  {
    label: "전압 입력",
    values: ["16채널 (차동)", null, "8채널 (차동)"],
  },
  { label: "전류 입력 (0–20mA)", values: ["2채널", null, "2채널"] },
  { label: "전압 입력 범위", values: [ANALOG_RANGE, null, ANALOG_RANGE] },
  {
    label: "분해능 / 샘플링",
    values: ["12-bit / 500 kSps", null, "12-bit / 500 kSps"],
  },
  {
    label: "디지털 센서 연결",
    values: [null, "I2C, SPI, UART", "I2C, SPI, UART"],
  },
  { label: "절연 디지털 입력", values: [null, "2채널", "지원"] },
  { label: "통신", values: [NETWORK, NETWORK, NETWORK] },
  { label: "전원", values: ["DC 24V", "DC 24V", "DC 24V"] },
  {
    label: "크기 (L × W × H)",
    values: ["120 × 61 × 38mm", "120 × 61 × 38mm", "120 × 61 × 38mm"],
  },
];

export const sensors = [
  {
    name: "무선 진동 센서",
    model: "SHT-WVBS",
    watches: "설비 상태",
    description:
      "설비에 붙여 두면 진동을 Wi-Fi로 게이트웨이에 보냅니다. 모터나 펌프처럼 돌아가는 설비의 변화를 살피는 데 씁니다.",
    element: "IIS3DWB 진동 센서",
  },
  {
    name: "열화상 센서",
    model: "",
    watches: "온도 분포",
    description:
      "한 점이 아니라 면 전체의 온도를 봅니다. 여러 대를 게이트웨이 하나에 모아 운용할 수 있습니다.",
    element: "MLX90642 열화상 센서",
  },
  {
    name: "UV 조도 균일도 측정 장치",
    model: "SHT-UVM",
    watches: "경화 품질",
    description:
      "들고 다니며 UV 조도가 고르게 나오는지 32개 지점에서 한 번에 잽니다. 2026 광융합 시제품제작 지원사업으로 개발하는 장치입니다.",
    element: "32채널 UV 측정",
  },
];

export const platformParts = [
  {
    name: "센서",
    description: "진동 · 열화상 · UV 센서를 필요한 만큼 골라 설비에 붙입니다",
  },
  {
    name: "엣지 게이트웨이",
    description: "Wi-Fi로 모인 신호를 EG-Icon이 현장에서 수집하고 분석합니다",
  },
  {
    name: "웹 대시보드",
    description: "상태와 이상 징후를 브라우저에서 바로 확인합니다",
  },
];
