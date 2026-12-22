import {ads} from "@/constants/films";
import {archive, built} from "@/constants/projects";
import {FAQ, SITE, ownedProfiles} from "@/constants/site";
import {getPosts, topicById, type Post} from "@/lib/blog";

// Plain-Markdown guides for AI assistants, following the llms.txt proposal
// (https://llmstxt.org): /llms.txt is the short map of who Adib is and where
// everything lives; /llms-full.txt adds the full text of every blog post.
// Both are built from the same data as the pages, so they never drift.

// "0:30" -> 30
const seconds = (d: string) => d.split(":").reduce((t, n) => t * 60 + Number(n), 0);

const abs = (path: string) => (path.startsWith("http") ? path : `${SITE.url}${path}`);

function intro() {
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.name} is an ${SITE.jobTitle}. The site ${new URL(SITE.url).host} is the portfolio and blog. Most of the text below comes from the site, in the first person.`,
    "",
    `- Roles: ${SITE.roles.join(", ")}`,
    `- Contact: ${SITE.email}, or the form at ${abs("/#contact")}`,
    `- Affiliate brand: ${SITE.velvet.name} on Pinterest${SITE.socials.pinterest ? ` (${SITE.socials.pinterest})` : ""}`,
    `- Affiliate disclosure: ${SITE.amazonDisclosure} Posts with affiliate links say so before the first link (${abs("/disclosure")}).`,
    "",
    `## About`,
    "",
    SITE.about.statement,
    "",
    ...SITE.abilities.map((a) => `- **${a.role}: ${a.title}.** ${a.line}`),
  ];
}

function work() {
  return [
    "## Work built with AI",
    "",
    SITE.work.intro,
    "",
    ...built.map((p) => `- [${p.title}](${p.link}): ${p.kind}. ${p.description} Built with ${p.builtWith.join(", ")}.`),
    "",
    "## Ads and films",
    "",
    SITE.films.intro,
    "",
    ...ads.map((a) => `- ${a.title}: a ${seconds(a.duration)}-second ${a.aspect === "9:16" ? "vertical" : "widescreen"} ad (${a.businessType.toLowerCase()}). Watch at ${abs("/#films")}`),
    "",
    SITE.films.more,
    "",
    "## How I work",
    "",
    SITE.process.intro,
    "",
    ...SITE.process.steps.map((s, i) => `${i + 1}. **${s.name}.** ${s.line}`),
    "",
    "## Tools",
    "",
    SITE.hats.intro,
    "",
    ...SITE.abilities.map((a) => `- ${a.role}: ${a.makes}. Tools: ${a.tools.join(", ")}.`),
    `- ${SITE.work.archiveTitle}: ${SITE.work.archiveIntro}`,
  ];
}

function journalIndex(posts: Post[]) {
  return [
    "## Blog",
    "",
    `${SITE.journal.intro} RSS: ${abs("/blog/rss.xml")}`,
    "",
    ...posts.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)}): ${p.description}`),
  ];
}

function questions() {
  return ["## Questions", "", ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""])];
}

function profiles() {
  return ["## Profiles", "", ...ownedProfiles.map((p) => `- [${p.label}](${p.href})`)];
}

function optional() {
  return [
    "## Optional",
    "",
    `- [Full text of every blog post](${abs("/llms-full.txt")})`,
    ...archive.map((p) => `- [${p.title}](${p.link}): ${p.description} An earlier app, written by hand.`),
    `- [Affiliate disclosure](${abs("/disclosure")})`,
    `- [Privacy](${abs("/privacy")})`,
  ];
}

export function llmsTxt() {
  const posts = getPosts();
  return [
    ...intro(),
    "",
    ...work(),
    "",
    ...journalIndex(posts),
    "",
    ...questions(),
    ...profiles(),
    "",
    ...optional(),
    "",
  ].join("\n");
}

// A post as plain Markdown. Product cards become text: the shopping links
// (and the disclosure that has to come before them) live on the post page.
function postText(p: Post) {
  const body = p.body
    .replace(/^\[\[product:([a-z0-9-]+)\]\]\s*$/gm, (_, id: string) => {
      const product = p.products.find((x) => x.id === id);
      if (!product) return "";
      const name =
        product.brand && !product.name.toLowerCase().startsWith(product.brand.toLowerCase())
          ? `${product.brand} ${product.name}`
          : product.name;
      return `- **${name}** (${product.merchant}): ${product.note}`;
    })
    // Site-relative links, made absolute.
    .replace(/\]\((\/[^)]*)\)/g, (_, path: string) => `](${abs(path)})`)
    .trim();

  return [
    `# ${p.title}`,
    "",
    `URL: ${abs(`/blog/${p.slug}`)}`,
    `By ${SITE.name}. Published ${p.date}${p.updated ? `, updated ${p.updated}` : ""}. Topic: ${topicById(p.topic)?.label}.`,
    ...(p.affiliate
      ? ["", `Disclosure: this post has affiliate links on the page. ${SITE.amazonDisclosure}`]
      : []),
    "",
    `> ${p.description}`,
    "",
    body,
    ...(p.faq.length ? ["", "## Quick answers", "", ...p.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""])] : []),
  ]
    .join("\n")
    .trim();
}

export function llmsFullTxt() {
  const posts = getPosts();
  return [llmsTxt().trim(), "", "---", "", posts.map(postText).join("\n\n---\n\n"), ""].join("\n");
}
