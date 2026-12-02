import type { LegalDocument } from "@/constants/content/legal";

const updatedFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">{document.title}</h1>
      <p className="mt-3 text-sm text-muted">
        Last updated <time dateTime={document.updated}>{updatedFormat.format(new Date(document.updated))}</time>
      </p>
      <p className="mt-8 text-lg leading-relaxed">{document.intro}</p>
      {document.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-2xl font-medium">{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
