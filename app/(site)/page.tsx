import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { Hero } from "@/components/sections/hero";
import { PartnersStrip } from "@/components/sections/partners-strip";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Testimonials } from "@/components/sections/testimonials";
import { CallToAction } from "@/components/sections/cta";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/",
    en: { title: "SenayCreatives — Digital agency in Addis Ababa", description: site.description },
    am: {
      title: "SenayCreatives — በአዲስ አበባ የሚገኝ ዲጂታል ኤጀንሲ",
      description: "SenayCreatives በአዲስ አበባ የሚገኝ ዲጂታል ኤጀንሲ ነው፦ አፕ ልማት፣ ሙሉ ዲጂታላይዜሽን፣ ዲጂታል ማርኬቲንግ፣ በAI የታገዘ ብጁ አውቶሜሽን እና ማረፊያ ገጾች።",
    },
  });
}

export default function Home() {
  return (
    <>
      <Hero />
      <PartnersStrip />
      <ServicesOverview />
      <FeaturedProjects />
      <Testimonials />
      <CallToAction />
    </>
  );
}
