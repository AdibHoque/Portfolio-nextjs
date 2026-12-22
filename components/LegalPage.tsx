// Frame for the disclosure and privacy pages: a title, an effective date, and
// long-form text set like a blog post.
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="room room-paper pb-24 pt-28 sm:pb-32 sm:pt-40">
      <article className="shell">
        <h1 className="cut cut-xl">{title}</h1>
        <p className="mt-7 text-soft">Last updated {updated}</p>
        <div className="prose-post mt-12 max-w-[43rem]">{children}</div>
      </article>
    </main>
  );
}
