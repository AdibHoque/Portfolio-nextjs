import PageHalo from "@/components/PageHalo";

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
    <main className="relative isolate">
      <PageHalo />
      <article className="shell pb-24 pt-32 sm:pb-32 sm:pt-40">
        <div className="mx-auto max-w-[44rem]">
          <h1 className="title text-[clamp(2.75rem,7vw,4.75rem)]">{title}</h1>
          <p className="mt-6 border-t border-line pt-5 text-[15px] text-faint">Last updated {updated}</p>
          <div className="prose-journal mt-10">{children}</div>
        </div>
      </article>
    </main>
  );
}
