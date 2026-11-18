import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { MeetBrix } from "@/components/meet-brix";
import { HowItWorks } from "@/components/how-it-works";
import { Capabilities } from "@/components/capabilities";
import { Comparison } from "@/components/comparison";
import { WhoFor } from "@/components/who-for";
import { FoundingPartners } from "@/components/founding-partners";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <Problem />
        <MeetBrix />
        {/* <HowItWorks /> */}
        <Capabilities />
        <Comparison />
        <WhoFor />
        <FoundingPartners />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
