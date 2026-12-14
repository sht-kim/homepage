"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { submitInquiry } from "@/app/actions";
import { cn } from "@/lib/cn";
import {
  inquiryTypes,
  type InquiryField,
  type InquiryState,
  type InquiryType,
} from "@/lib/inquiry";
import { site } from "@/lib/site";
import { buttonClass } from "./Button";

const inputClass =
  "block min-h-12 w-full rounded-xl border-[1.5px] border-[#8b92a3] bg-paper px-3.5 py-3 text-base text-ink placeholder:text-[#646c80] aria-invalid:border-[#b3261e]";
const labelClass = "mb-2 block text-[14.5px] font-bold";
const initialState: InquiryState = { status: "idle" };

export function InquiryForm({ defaultType }: { defaultType: InquiryType }) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "sent" || state.status === "failed")
      resultRef.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="rounded-[20px] bg-paper p-[clamp(1.5rem,4vw,2.5rem)] text-ink"
      >
        <h3 className="text-2xl">상담 신청을 접수했습니다</h3>
        <p className="mt-3 text-soft">
          남겨 주신 연락처로 1영업일 안에 담당자가 연락드립니다.
        </p>
      </div>
    );
  }

  const errorProps = (field: InquiryField) => ({
    "aria-invalid": state.errors?.[field] ? true : undefined,
    "aria-describedby": state.errors?.[field] ? `${field}-error` : undefined,
  });

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        // 접수에 실패해도 적은 내용이 지워지지 않도록 직접 전송한다
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="grid gap-[18px] rounded-[20px] bg-paper p-[clamp(1.25rem,3vw,2rem)] text-ink"
    >
      <fieldset>
        <legend className={labelClass}>문의 유형</legend>
        <div className="flex flex-wrap gap-2">
          {inquiryTypes.map((type) => (
            <label
              key={type}
              className="flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] border-line px-4 text-[15px] font-semibold has-checked:border-navy has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-signal"
            >
              <input
                type="radio"
                name="type"
                value={type}
                defaultChecked={type === defaultType}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
        <FieldError field="type" state={state} />
      </fieldset>

      <div className="grid gap-[18px] sm:grid-cols-2 sm:gap-4">
        <div>
          <label htmlFor="company" className={labelClass}>
            회사명
          </label>
          <input
            id="company"
            name="company"
            required
            maxLength={100}
            autoComplete="organization"
            className={inputClass}
            {...errorProps("company")}
          />
          <FieldError field="company" state={state} />
        </div>
        <div>
          <label htmlFor="person" className={labelClass}>
            담당자 (선택)
          </label>
          <input
            id="person"
            name="person"
            maxLength={50}
            autoComplete="name"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-info" className={labelClass}>
          연락처
        </label>
        <input
          id="contact-info"
          name="contact"
          required
          maxLength={100}
          placeholder="전화번호 또는 이메일"
          className={inputClass}
          {...errorProps("contact")}
        />
        <FieldError field="contact" state={state} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          현장 상황 (선택)
        </label>
        <textarea
          id="message"
          name="message"
          maxLength={3000}
          placeholder="설비 종류, 감시하고 싶은 항목, 대략적인 수량을 적어 주세요"
          className={cn(inputClass, "min-h-[120px] resize-y")}
        />
      </div>

      {/* 자동 등록 방지용 칸 */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          입력하지 마세요
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-[15px] font-semibold">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            className="mt-1 size-[18px] shrink-0 accent-navy"
            {...errorProps("consent")}
          />
          개인정보 수집·이용에 동의합니다 (필수)
        </label>
        <p className="mt-1.5 pl-7 text-[13.5px] text-soft">
          상담 답변을 위해 회사명, 담당자, 연락처를 수집하고 1년 동안 보관한 뒤
          삭제합니다. 동의하지 않으실 수 있으나, 이 경우 상담 신청을 접수할 수
          없습니다.
        </p>
        <FieldError field="consent" state={state} />
      </div>

      <div>
        <button
          type="submit"
          disabled={pending}
          className={buttonClass("primary", "cursor-pointer disabled:cursor-wait disabled:opacity-70")}
        >
          {pending ? "보내는 중" : "상담 신청하기"}
        </button>
      </div>

      {state.status === "failed" && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border-[1.5px] border-[#b3261e] p-4 text-[15px]"
        >
          <b className="block">신청이 전송되지 않았습니다</b>
          적으신 내용은 그대로 남아 있습니다.{" "}
          <a href={state.mailto} className="font-bold text-link underline">
            작성한 내용으로 메일 쓰기
          </a>
          를 누르거나 {site.email}로 보내 주세요.
        </div>
      )}
    </form>
  );
}

function FieldError({
  field,
  state,
}: {
  field: InquiryField;
  state: InquiryState;
}) {
  const message = state.errors?.[field];
  if (!message) return null;
  return (
    <p
      id={`${field}-error`}
      role="alert"
      className="mt-1.5 text-[14.5px] font-semibold text-[#b3261e]"
    >
      {message}
    </p>
  );
}
