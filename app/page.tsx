import About from "@/components/main/About";
import Build from "@/components/main/Build";
import {Contact} from "@/components/main/ContactUs";
import Films from "@/components/main/Films";
import Hero from "@/components/main/Hero";
import JournalTeaser from "@/components/main/JournalTeaser";

// Velvet rooms are for watching (hero, films, footer); blush rooms are for
// reading (build, journal, about, contact). Keep Header.tsx's links in step
// with these section ids.
export default function Home() {
  return (
    <main>
      <Hero />
      <Build />
      <Films />
      <JournalTeaser />
      <About />
      <Contact />
    </main>
  );
}
