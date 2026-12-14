import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Why from "@/components/Why";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Process />
      {/* <Work /> */}
      <Why />
      <Industries />
      {/* <Testimonials /> */}
      <FinalCTA />
      <Contact />
    </>
  );
}
