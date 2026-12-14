"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { nav } from "@/lib/site";
import { buttonClass } from "./Button";
import { Container } from "./Container";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    // 메뉴를 연 채 화면이 넓어지면 닫는다
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-field/95 backdrop-blur-md">
      <Container className="flex h-[68px] items-center gap-4">
        <Link href="/" onClick={close} aria-label="신호테크놀로지 홈">
          <Image
            src="/shinho-logo.png"
            alt=""
            width={1160}
            height={224}
            loading="eager"
            sizes="155px"
            className="h-[26px] w-auto sm:h-[30px]"
          />
        </Link>

        <nav aria-label="주 메뉴" className="ml-auto hidden gap-1 lg:flex">
          {nav.map((item) => {
            const current = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-[15px] font-semibold transition-colors hover:bg-paper hover:text-ink",
                  current ? "text-ink" : "text-soft"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href="#contact"
          onClick={close}
          className={buttonClass(
            "primary",
            "ml-auto min-h-11! px-[18px]! text-[15px]! lg:ml-0"
          )}
        >
          상담 신청
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className="-mr-2 grid size-11 place-items-center rounded-lg lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="모바일 메뉴"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] overflow-y-auto border-b border-line bg-field shadow-[0_24px_32px_-24px_rgba(20,27,51,0.35)] lg:hidden"
      >
        <Container className="py-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex min-h-[52px] items-center border-b border-line font-semibold last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </nav>
    </header>
  );
}
