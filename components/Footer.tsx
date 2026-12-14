import Image from "next/image";
import Link from "next/link";
import { nav } from "@/lib/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-9 text-sm text-soft">
      <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <Image
          src="/shinho-logo.png"
          alt="SHT 신호테크놀로지"
          width={1160}
          height={224}
          sizes="124px"
          className="h-6 w-auto"
        />
        <nav aria-label="하단 메뉴" className="flex flex-wrap gap-x-5">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="py-1.5 hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <span>© {new Date().getFullYear()} 신호테크놀로지</span>
      </Container>
    </footer>
  );
}
