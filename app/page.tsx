import JsonLd from "@/components/JsonLd";
import Abilities from "@/components/main/Abilities";
import About from "@/components/main/About";
import {Contact} from "@/components/main/ContactUs";
import Faq from "@/components/main/Faq";
import Hero from "@/components/main/Hero";
import Marquee from "@/components/main/Marquee";
import Picks from "@/components/main/Picks";
import ProcessStory from "@/components/main/ProcessStory";
import Showreel from "@/components/main/Showreel";
import Toolkit from "@/components/main/Toolkit";
import Work from "@/components/main/Work";
import {FAQ, SITE} from "@/constants/site";
import {built} from "@/constants/projects";
import {pageMetadata} from "@/lib/meta";
import {abs, ids} from "@/lib/schema";

export const metadata = pageMetadata({
  title: SITE.title,
  absolute: true,
  description: SITE.description,
  path: "/",
  ownImage: true,
});

// The homepage is Adib's profile: the person, the work he has shipped, and
// the questions people ask about him.
const graph = [
  {
    "@type": "ProfilePage",
    "@id": ids.profile,
    url: `${SITE.url}/`,
    name: SITE.title,
    description: SITE.description,
    inLanguage: "en",
    isPartOf: {"@id": ids.website},
    mainEntity: {"@id": ids.person},
    hasPart: {"@id": `${SITE.url}/#work`},
  },
  {
    "@type": "ItemList",
    "@id": `${SITE.url}/#work`,
    name: SITE.work.title,
    description: SITE.work.intro,
    itemListElement: built.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        genre: p.kind,
        description: p.description,
        url: p.link,
        image: abs(p.image),
        creator: {"@id": ids.person},
      },
    })),
  },
  {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    isPartOf: {"@id": ids.website},
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {"@type": "Answer", text: f.a},
    })),
  },
];

// Keep Header.tsx's links in step with these section ids: #work, #films,
// #picks, #about, #contact.
export default function Home() {
  return (
    <main>
      <JsonLd graph={graph} />
      <Hero />
      <Marquee />
      <Abilities />
      <ProcessStory />
      <Work />
      <Showreel />
      <Toolkit />
      <Picks />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
