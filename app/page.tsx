import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PlatformMarquee from "@/components/PlatformMarquee";
import Stats from "@/components/Stats";
import CaseStudies from "@/components/CaseStudies";
import Services from "@/components/Services";
import WhyChoose from "@/components/WhyChoose";
import VideoSection from "@/components/VideoSection";
import Founder from "@/components/Founder";
import Academy from "@/components/Academy";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();

  return (
    <main>
      <Navbar
        logoUrl={content.settings.logoUrl}
        links={content.settings.navLinks}
      />
      <Hero data={content.hero} />
      <PlatformMarquee platforms={content.marquee.platforms} />
      <Stats data={content.stats} />
      <CaseStudies data={content.projects} />
      <Services data={content.services} />
      <WhyChoose data={content.whyChoose} />
      <VideoSection data={content.video} />
      <Founder data={content.founder} />
      <Academy data={content.academy} />
      <Testimonials data={content.testimonials} />
      <Faq data={content.faq} />
      <CtaSection data={content.cta} />
      <Footer data={content.footer} logoUrl={content.settings.logoUrl} />
    </main>
  );
}
