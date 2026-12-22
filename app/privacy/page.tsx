import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import {SITE} from "@/constants/site";
import {pageMetadata} from "@/lib/meta";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "What adibhoque.me collects, why, and who else sees it.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy" updated="December 22, 2026">
      <p>
        This site is run by me, {SITE.name}. It has no accounts, no analytics,
        no advertising trackers and no cookies of its own. Here is everything
        that does involve your data.
      </p>
      <p>
        The only thing this site stores in your browser is whether you left
        the light on or off, so its pages open the same way next time. It is
        kept in local storage, holds nothing about you, and stays until you
        clear your browser’s data for this site. Nothing is stored until you
        use the switch.
      </p>

      <h2>The contact form</h2>
      <p>
        When you send the form on the homepage, your name, email address and
        message go to me through EmailJS, a service that delivers form messages
        by email. I use them only to reply to you, and I delete them when you
        ask. EmailJS processes the message under its own privacy policy.
      </p>

      <h2>Hosting</h2>
      <p>
        Like any website, the server that delivers these pages keeps standard
        request logs, such as IP address, browser type and the page requested,
        for security and to keep the site running. I don’t use them to
        identify you.
      </p>

      <h2>Videos</h2>
      <p>
        The ads on the homepage load from media.cognitionireland.com, the
        studio’s own video server, only when you press play. That server
        sees a normal request for the file.
      </p>

      <h2>Affiliate links</h2>
      <p>
        When you follow an affiliate link, for example to Amazon, the store may
        set its own cookies so it can credit the sale. That happens on the
        store’s site and is covered by its privacy policy, not this one.
        The <Link href="/disclosure">affiliate disclosure</Link> explains how
        those links work.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask what I hold about you, ask me to correct it, or ask me to
        delete it. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and
        I’ll reply within a week.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, the date at the top changes with it.
      </p>
    </LegalPage>
  );
}
