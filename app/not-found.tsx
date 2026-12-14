import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Contact } from "@/components/Contact";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다" };

export default function NotFound() {
  return (
    <>
      <PageIntro
        title="찾으시는 페이지가 없습니다"
        lede="주소가 바뀌었거나 삭제된 페이지입니다. 아래에서 원하는 곳으로 이동해 주세요."
      >
        <ButtonLink href="/">홈으로</ButtonLink>
        <ButtonLink href="/products" variant="outline">
          제품 보기
        </ButtonLink>
      </PageIntro>
      <Contact />
    </>
  );
}
