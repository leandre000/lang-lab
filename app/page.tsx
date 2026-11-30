import dynamic from "next/dynamic";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { LearningModes } from "@/components/sections/learning-modes";
import { Navbar } from "@/components/sections/navbar";
import { Team } from "@/components/sections/team";
import { TheGap } from "@/components/sections/the-gap";
import { WhatWeDo } from "@/components/sections/what-we-do";

const ApplySection = dynamic(() =>
  import("@/components/sections/apply-section").then((m) => m.ApplySection)
);
const Partners = dynamic(() =>
  import("@/components/sections/partners").then((m) => m.Partners)
);
const Faq = dynamic(() =>
  import("@/components/sections/faq").then((m) => m.Faq)
);

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <TheGap />
        <HowItWorks />
        <WhatWeDo />
        <LearningModes />
        <ApplySection />
        <Team />
        <Partners />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
