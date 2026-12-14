"use server";

import {
  inquiryTypes,
  type InquiryState,
  type InquiryType,
} from "@/lib/inquiry";
import { site } from "@/lib/site";

const LIMITS = { company: 100, person: 50, contact: 100, message: 3000 };

function read(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitInquiry(
  _prev: InquiryState,
  form: FormData
): Promise<InquiryState> {
  // 사람에게는 보이지 않는 칸. 채워져 있으면 자동 등록 프로그램이므로 조용히 버린다.
  if (read(form, "website")) return { status: "sent" };

  const type = read(form, "type");
  const company = read(form, "company").slice(0, LIMITS.company);
  const person = read(form, "person").slice(0, LIMITS.person);
  const contact = read(form, "contact").slice(0, LIMITS.contact);
  const message = read(form, "message").slice(0, LIMITS.message);

  const errors: InquiryState["errors"] = {};
  if (!inquiryTypes.includes(type as InquiryType))
    errors.type = "문의 유형을 골라 주세요.";
  if (!company) errors.company = "회사명을 입력해 주세요.";
  if (!contact) errors.contact = "답변받을 전화번호나 이메일을 입력해 주세요.";
  if (read(form, "consent") !== "yes")
    errors.consent = "개인정보 수집·이용에 동의해 주셔야 접수할 수 있습니다.";
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const subject = `[홈페이지 문의] ${type} - ${company}`.replace(/\s+/g, " ");
  const text = [
    `문의 유형: ${type}`,
    `회사명: ${company}`,
    `담당자: ${person || "-"}`,
    `연락처: ${contact}`,
    "",
    "현장 상황:",
    message || "-",
  ].join("\n");

  try {
    await sendMail({ subject, text, replyTo: contact });
    return { status: "sent" };
  } catch (error) {
    console.error("상담 신청 메일 발송 실패:", error);
    return {
      status: "failed",
      mailto: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
    };
  }
}

async function sendMail({
  subject,
  text,
  replyTo,
}: {
  subject: string;
  text: string;
  replyTo: string;
}) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  if (!key || !from)
    throw new Error("RESEND_API_KEY 또는 INQUIRY_FROM이 설정되지 않았습니다.");

  const isEmail = /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(replyTo);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [process.env.INQUIRY_TO || site.email],
      subject,
      text,
      ...(isEmail && { reply_to: replyTo }),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok)
    throw new Error(`Resend ${response.status}: ${await response.text()}`);
}
