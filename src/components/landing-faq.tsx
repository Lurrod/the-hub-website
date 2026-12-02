import { FAQ, type LandingQuestion } from "@/lib/landing-faq";

/** Réponse, avec son lien posé sur le libellé qu'elle contient. */
function Answer({ answer, link }: Pick<LandingQuestion, "answer" | "link">) {
  if (!link) return answer;
  const [before, after] = answer.split(link.label);
  return (
    <>
      {before}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white underline underline-offset-4 hover:text-[var(--accent)]"
      >
        {link.label}
      </a>
      {after}
    </>
  );
}

/** `<details>` natifs, tous fermés : ils s'ouvrent sans JavaScript. */
export default function LandingFaq() {
  return (
    <section aria-labelledby="ld-faq" className="ld-sec ld-wrap ld-two">
      <h2 id="ld-faq" className="ld-h2">
        Avant de te lancer.
      </h2>
      <div>
        {FAQ.map((f) => (
          <details key={f.question} className="ld-faq">
            <summary>
              {f.question}
              <svg viewBox="0 0 18 18" className="h-[18px] w-[18px]" aria-hidden="true">
                <path
                  d="M9 2v14M2 9h14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <p className="max-w-[640px] pb-6 text-pretty text-[var(--text-muted)]">
              <Answer answer={f.answer} link={f.link} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
