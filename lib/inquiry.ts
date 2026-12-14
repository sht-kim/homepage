export const inquiryTypes = [
  "플랫폼 도입 상담",
  "엣지 게이트웨이 견적",
  "맞춤 개발 의뢰",
  "교육 신청",
] as const;

export type InquiryType = (typeof inquiryTypes)[number];

export type InquiryField = "type" | "company" | "contact" | "consent";

export type InquiryState = {
  status: "idle" | "invalid" | "failed" | "sent";
  errors?: Partial<Record<InquiryField, string>>;
  /** 발송에 실패했을 때, 작성한 내용이 담긴 메일 쓰기 링크 */
  mailto?: string;
};
