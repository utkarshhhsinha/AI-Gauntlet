"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { useAuthStore } from "@ai-gauntlet/core/auth";
import { useLocale } from "../i18n";
import { useDashboardCtaHref } from "../utils/use-dashboard-cta";
import {
  ClaudeCodeLogo,
  CodexLogo,
  GeminiCliLogo,
  OpenClawLogo,
  OpenCodeLogo,
  heroButtonClassName,
} from "./shared";

export function LandingHero() {
  const { t } = useLocale();
  const user = useAuthStore((s) => s.user);
  const ctaHref = useDashboardCtaHref();

  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#06090f] text-white">
      <LandingBackdrop />

      <main className="relative z-10 w-full">
        <section
          id="product"
          className="mx-auto max-w-[1200px] px-4 pb-12 pt-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1040px] text-center">
            <h1 className="landing-serif text-[3.4rem] leading-[0.95] tracking-[-0.038em] text-white drop-shadow-[0_10px_34px_rgba(0,0,0,0.55)] sm:text-[4.6rem] lg:text-[5.8rem]">
              {t.hero.headlineLine1}
              <br />
              <span className="bg-gradient-to-r from-sky-200 via-blue-100 to-amber-200 bg-clip-text text-transparent">
                {t.hero.headlineLine2}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[780px] text-body-lg leading-7 text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-title">
              {t.hero.subheading}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href={ctaHref} className={heroButtonClassName("solid")}>
                {user ? t.header.dashboard : t.hero.cta}
              </Link>
              <Link
                href="/download"
                className={heroButtonClassName("ghost")}
              >
                <Download className="size-4" aria-hidden />
                {t.hero.downloadDesktop}
              </Link>
              <Link
                href="/contact-sales"
                className="group inline-flex items-center justify-center gap-1.5 rounded-[12px] px-3 py-3 text-body font-semibold text-slate-300 transition-colors hover:text-white"
              >
                {t.hero.talkToSales}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-8">
            <span className="text-body text-slate-400">
              {t.hero.worksWith}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2.5 text-slate-200/90">
                <ClaudeCodeLogo className="size-5" />
                <span className="text-body font-medium">Claude Code</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-200/90">
                <CodexLogo className="size-5" />
                <span className="text-body font-medium">Codex</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-200/90">
                <GeminiCliLogo className="size-5" />
                <span className="text-body font-medium">Gemini CLI</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-200/90">
                <OpenClawLogo className="size-5" />
                <span className="text-body font-medium">OpenClaw</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-200/90">
                <OpenCodeLogo className="size-5" />
                <span className="text-body font-medium">OpenCode</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function LandingBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image
        src="/images/landing-floral-bg.jpg"
        alt=""
        fill
        preload
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Soft atmospheric scrim so white hero typography remains high-contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/55 via-[#070b14]/35 to-[#070b14]/65" />
    </div>
  );
}
