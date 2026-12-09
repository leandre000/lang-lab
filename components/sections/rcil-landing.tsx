"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroAiDemo } from "@/components/graphics/hero-ai-demo";
import { RippleMotif } from "@/components/graphics/ripple-motif";
import { HeroThreadBackdrop, TheThreadScroll } from "@/components/graphics/the-thread";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { FormModal, type ActiveModal } from "@/components/sections/form-modal";
import { RcilFooter } from "@/components/sections/rcil-footer";
import { RcilNavbar } from "@/components/sections/rcil-navbar";
import { Button } from "@/components/ui/button";
import { rcilContent } from "@/lib/content";

export interface CohortMemberPublic {
  id: string;
  display_name: string;
  faculty: string;
  university: string;
  quote: string;
}

export interface PostPublic {
  id: string;
  title: string;
  slug: string;
  summary: string;
  published_at: string | null;
}

const AI_CARD_TONES = {
  amber: "border-[#F5D799] bg-[#FEF6E6] text-[#8C5200]",
  blue: "border-[#BDD6EE] bg-[#EDF4FB] text-[#1B4E80]",
  teal: "border-[#A8D5D1] bg-[#E3F1F0] text-[#0E655F]",
  rose: "border-[#F2C2CB] bg-[#FDF0F2] text-[#9B1E35]",
} as const;

export function RcilLanding({
  cohortMembers,
  posts,
  announcement,
}: {
  cohortMembers: CohortMemberPublic[];
  posts: PostPublic[];
  announcement?: string | null;
}) {
  const [modal, setModal] = useState<ActiveModal>(null);

  return (
    <>
      <RcilNavbar onDonateClick={() => setModal({ type: "pledge", target: "cohort" })} />

      <main id="main-content" className="relative z-10">
        {announcement && (
          <div className="bg-[#117A73] px-4 py-2 text-center text-xs font-medium text-white">
            {announcement}
          </div>
        )}

        {/* 1. HERO (Dark Navy) */}
        <section className="relative overflow-hidden bg-[#17202A] pt-32 pb-20 text-[#FAF9F5] sm:pt-36 sm:pb-28">
          <HeroThreadBackdrop />
          <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#5ED1C7]">
                  {rcilContent.hero.eyebrow}
                </p>
                <h1 className="hero-headline font-display mt-4 font-bold text-[#FAF9F5]">
                  {rcilContent.hero.h1}
                </h1>
                <p className="mt-6 max-w-[56ch] text-base leading-[1.65] text-[#FAF9F5]/80 sm:text-lg">
                  {rcilContent.hero.sub}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Button
                      variant="amber"
                      size="lg"
                      onClick={() => setModal({ type: "companion" })}
                    >
                      {rcilContent.hero.ctas.companion}
                    </Button>
                  </Magnetic>
                  <Button
                    variant="white"
                    size="lg"
                    onClick={() => setModal({ type: "university" })}
                  >
                    {rcilContent.hero.ctas.university}
                  </Button>
                  <Button
                    variant="outlineDark"
                    size="lg"
                    onClick={() => setModal({ type: "research" })}
                  >
                    {rcilContent.hero.ctas.research}
                  </Button>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setModal({ type: "student" })}
                    className="text-sm font-medium text-[#5ED1C7] underline underline-offset-4 hover:text-[#F0A63C] cursor-pointer"
                  >
                    Student? Apply to the cohort →
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroAiDemo />
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHAT WE BELIEVE (Paper) */}
        <section className="section-pad bg-[#FAF9F5]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
                {rcilContent.believe.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 max-w-4xl font-semibold text-[#17202A]">
                {rcilContent.believe.h2}
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <p className="max-w-[60ch] text-base leading-[1.65] text-[#5B6670] sm:text-lg">
                  {rcilContent.believe.p1}
                </p>
                <p className="max-w-[60ch] text-base leading-[1.65] text-[#5B6670] sm:text-lg">
                  {rcilContent.believe.p2}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. WHAT WE DO (Paper) */}
        <section id="what-we-do" className="section-pad border-t border-[#E4E2DB] bg-[#FAF9F5]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
                {rcilContent.whatWeDo.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 max-w-3xl font-semibold text-[#17202A]">
                {rcilContent.whatWeDo.h2}
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {rcilContent.whatWeDo.cards.map((card, i) => (
                <Reveal key={card.num} delay={i * 0.07}>
                  <TiltCard className="card-surface h-full p-7 sm:p-8">
                    <span className="font-mono-label text-xs font-bold text-[#117A73]">
                      {card.num}
                    </span>
                    <h3 className="font-display mt-3 text-2xl font-semibold text-[#17202A]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#5B6670]">{card.body}</p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>

            <TheThreadScroll nodes={rcilContent.whatWeDo.threadNodes} />
          </div>
        </section>

        {/* 4. WHAT A COMPANION DOES (Teal full-bleed) */}
        <section className="section-pad bg-[#117A73] text-white">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                {rcilContent.companionDoes.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 max-w-3xl font-semibold text-white">
                {rcilContent.companionDoes.h2}
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <p className="max-w-[58ch] text-base leading-[1.65] text-white/90 sm:text-lg">
                  {rcilContent.companionDoes.p1}
                </p>
                <p className="max-w-[58ch] text-base leading-[1.65] text-white/90 sm:text-lg">
                  {rcilContent.companionDoes.p2}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. THE AI PLATFORM (Paper) */}
        <section id="ai-platform" className="section-pad bg-[#FAF9F5]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <Reveal className="lg:col-span-5">
                <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
                  {rcilContent.aiPlatform.eyebrow}
                </p>
                <h2 className="section-headline font-display mt-3 font-semibold text-[#17202A]">
                  {rcilContent.aiPlatform.h2}
                </h2>
                <p className="mt-5 max-w-[52ch] text-base leading-[1.65] text-[#5B6670]">
                  {rcilContent.aiPlatform.p}
                </p>
                <div className="mt-7">
                  <Button asChild size="lg">
                    <Link href="/portal/ai">
                      <span>{rcilContent.aiPlatform.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </Reveal>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {rcilContent.aiPlatform.cards.map((card, i) => (
                  <Reveal key={card.label} delay={i * 0.06}>
                    <div
                      className={`h-full rounded-[20px] border p-6 ${AI_CARD_TONES[card.tone]}`}
                    >
                      <p className="font-mono-label text-xs font-bold uppercase tracking-[0.12em]">
                        {card.label}
                      </p>
                      <p className="mt-3 text-[15px] leading-[1.6] text-[#17202A]">{card.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. TRAVEL TO TRANSFORM (Dark Navy) */}
        <section className="section-pad bg-[#17202A] text-[#FAF9F5]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#5ED1C7]">
                {rcilContent.travelToTransform.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 max-w-3xl font-semibold">
                {rcilContent.travelToTransform.h2}
              </h2>
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                <p className="max-w-[56ch] text-base leading-[1.65] text-[#FAF9F5]/80">
                  {rcilContent.travelToTransform.p1}
                </p>
                <p className="max-w-[56ch] text-base leading-[1.65] text-[#FAF9F5]/80">
                  {rcilContent.travelToTransform.p2}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-14 flex flex-col justify-between gap-6 rounded-[20px] border border-white/14 bg-white/5 p-8 sm:p-10 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#F0A63C]">
                    {rcilContent.travelToTransform.dataEyebrow}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-white sm:text-3xl">
                    {rcilContent.travelToTransform.dataH2}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#FAF9F5]/80">
                    {rcilContent.travelToTransform.dataP}
                  </p>
                </div>
                <Button
                  variant="amber"
                  size="lg"
                  className="shrink-0"
                  onClick={() => setModal({ type: "data_request" })}
                >
                  {rcilContent.travelToTransform.cta}
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. GET INVOLVED (Paper) */}
        <section id="get-involved" className="section-pad bg-[#FAF9F5]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
                {rcilContent.getInvolved.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 font-semibold text-[#17202A]">
                {rcilContent.getInvolved.h2}
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {rcilContent.getInvolved.cards.map((card, i) => (
                <Reveal key={card.type} delay={i * 0.06}>
                  <div className="card-surface flex h-full flex-col justify-between p-7 sm:p-8">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#17202A]">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.65] text-[#5B6670]">{card.body}</p>
                    </div>
                    <div className="mt-7">
                      <Button
                        variant={card.type === "companion" ? "primary" : "ghost"}
                        onClick={() => setModal({ type: card.type })}
                      >
                        {card.cta}
                      </Button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8. SUPPORT THE WORK (Soft Grey) */}
        <section id="support" className="section-pad border-t border-[#E4E2DB] bg-[#F6F6F6]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
                {rcilContent.supportWork.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 max-w-3xl font-semibold text-[#17202A]">
                {rcilContent.supportWork.h2}
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {rcilContent.supportWork.cards.map((card, i) => (
                <Reveal key={card.target} delay={i * 0.06}>
                  <div className="card-surface flex h-full flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#17202A]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.6] text-[#5B6670]">{card.body}</p>
                    </div>
                    <Button
                      variant="amber"
                      size="sm"
                      className="mt-6 w-full"
                      onClick={() => setModal({ type: "pledge", target: card.target })}
                    >
                      {card.cta}
                    </Button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 9. OUR COHORTS (Paper + Ripple motif) */}
        <section id="cohorts" className="section-pad relative overflow-hidden bg-[#FAF9F5]">
          <RippleMotif />
          <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
                {rcilContent.cohorts.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 font-semibold text-[#17202A]">
                {rcilContent.cohorts.h2}
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {cohortMembers.map((member, i) => {
                const initials = member.display_name
                  .split(/\s+/)
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <Reveal key={member.id} delay={i * 0.06}>
                    <div className="card-surface h-full p-6">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#117A73] to-[#17202A] font-display text-sm font-bold text-white">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display truncate text-lg font-semibold text-[#17202A]">
                            {member.display_name}
                          </h3>
                          <p className="truncate text-xs text-[#5B6670]">
                            {member.faculty}, {member.university}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-[1.6] text-[#17202A]">“{member.quote}”</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. NEWS (Paper) */}
        <section id="news" className="section-pad border-t border-[#E4E2DB] bg-[#FAF9F5]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Reveal>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
                {rcilContent.news.eyebrow}
              </p>
              <h2 className="section-headline font-display mt-3 font-semibold text-[#17202A]">
                {rcilContent.news.h2}
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.id} delay={i * 0.06}>
                  <article className="card-surface flex h-full flex-col overflow-hidden">
                    <div className="h-36 bg-gradient-to-br from-[#17202A] via-[#117A73] to-[#0E655F] p-5 flex items-end">
                      <span className="font-mono-label rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white">
                        {post.published_at
                          ? new Date(post.published_at).toLocaleDateString("en-RW", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })
                          : "RCIL Update"}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-semibold text-[#17202A]">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.6] text-[#5B6670]">{post.summary}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 11. FEEDBACK BAND (Teal) */}
        <section id="feedback" className="section-pad bg-[#117A73] text-white">
          <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="section-headline font-display font-semibold text-white">
                {rcilContent.feedbackBand.h2}
              </h2>
              <p className="mt-3 text-base leading-[1.65] text-white/90">
                {rcilContent.feedbackBand.p}
              </p>
            </div>
            <Button
              variant="amber"
              size="lg"
              className="shrink-0"
              onClick={() => setModal({ type: "feedback" })}
            >
              {rcilContent.feedbackBand.cta}
            </Button>
          </div>
        </section>
      </main>

      <RcilFooter
        onAction={(action) => {
          if (action === "pledge") setModal({ type: "pledge", target: "cohort" });
          else setModal({ type: action });
        }}
      />

      <FormModal active={modal} onClose={() => setModal(null)} />
    </>
  );
}
