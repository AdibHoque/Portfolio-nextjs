// Frame for the disclosure and privacy pages: a title, an effective date, and
// long-form text in the journal's reading style.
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
    <main className="on-blush">
      <article className="shell pb-24 pt-12 sm:pb-32 sm:pt-16">
        <div className="mx-auto max-w-[44rem]">
          <h1 className="title text-[clamp(2.75rem,7vw,4.5rem)]">{title}</h1>
          <p className="mt-6 border-t border-line pt-5 text-[15px] text-muted">
            Last updated {updated}
          </p>
          <div className="prose-journal mt-10">{children}</div>
        </div>
      </article>
    </main>
  );
}
