import Abilities from "@/components/main/Abilities";
import About from "@/components/main/About";
import {Contact} from "@/components/main/ContactUs";
import Hero from "@/components/main/Hero";
import Marquee from "@/components/main/Marquee";
import Picks from "@/components/main/Picks";
import ProcessStory from "@/components/main/ProcessStory";
import Showreel from "@/components/main/Showreel";
import Toolkit from "@/components/main/Toolkit";
import Work from "@/components/main/Work";

// Keep Header.tsx's links in step with these section ids: #work, #films,
// #picks, #about, #contact.
export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Abilities />
      <ProcessStory />
      <Work />
      <Showreel />
      <Toolkit />
      <Picks />
      <About />
      <Contact />
    </main>
  );
}
