export const customScopes = [
  {
    name: "센서·측정 회로",
    summary: "공정 맞춤 진동센서, 전류 측정 보드",
    when: "시중 센서가 현장의 물, 열, 공간 조건을 견디지 못할 때",
    examples: [
      "CMP 공정용 방수형 진동센서",
      "2축 로봇용 차동 출력 진동센서",
      "BLDC 모터 상전류 측정 보드",
    ],
  },
  {
    name: "산업 통신",
    summary: "장비 신호를 EtherNet/IP 등 PLC 통신으로 변환",
    when: "센서나 장비의 출력을 PLC가 바로 읽지 못할 때",
    examples: ["변위센서 출력을 EtherNet/IP로 바꿔 PLC에 연결하는 모듈"],
  },
  {
    name: "검사장비 개선",
    summary: "측정부 분석과 검사시간 단축",
    when: "검사 시간이 생산 속도를 따라가지 못할 때",
    examples: ["ICT 검사장비의 측정부 분석과 검사시간 단축"],
  },
  {
    name: "현장 소프트웨어",
    summary: "생산시점관리(POP), 모니터링 화면",
    when: "생산 현황을 종이나 엑셀로 옮겨 적고 있을 때",
    examples: ["Windows용 생산시점관리(POP) 시스템"],
  },
];

export const customSteps = [
  {
    name: "요구 확인",
    summary: "현장 방문, 신호와 목표 성능 정리",
  },
  {
    name: "설계 검토",
    summary: "하드웨어·펌웨어 구조와 일정 제안",
  },
  {
    name: "시제품",
    summary: "기능 검증용 시제품 제작",
  },
  {
    name: "현장 검증",
    summary: "고객 설비에서 성능 확인",
  },
  {
    name: "양산·지원",
    summary: "양산 납품과 유지보수",
  },
];
