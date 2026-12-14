import type { InquiryType } from "@/lib/inquiry";
import { site } from "@/lib/site";
import { InquiryForm } from "./InquiryForm";
import { Lede, Section } from "./Section";

export function Contact({
  defaultType = "플랫폼 도입 상담",
}: {
  defaultType?: InquiryType;
}) {
  return (
    <Section
      id="contact"
      tone="navy"
      className="grid items-start gap-[clamp(1.75rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div>
        <h2 className="text-title">어떤 현장인지 알려 주세요</h2>
        <Lede className="text-mist">
          문의 유형을 고르고 현장 상황을 적어 주시면, 1영업일 안에 담당자가
          연락드립니다.
        </Lede>
        <dl className="mt-7 grid grid-cols-[4em_1fr] gap-x-4 gap-y-2.5 text-base [&_dt]:text-mist">
          {site.phone && (
            <>
              <dt>전화</dt>
              <dd>
                <a href={`tel:${site.phone}`} className="hover:underline">
                  {site.phone}
                </a>
              </dd>
            </>
          )}
          <dt>이메일</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="break-all hover:underline">
              {site.email}
            </a>
          </dd>
          <dt>주소</dt>
          <dd>{site.address}</dd>
          <dt>운영</dt>
          <dd>{site.hours}</dd>
        </dl>
      </div>
      <InquiryForm defaultType={defaultType} />
    </Section>
  );
}
