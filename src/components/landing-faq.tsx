import { DISCORD_INVITE } from "@/components/legal";

const FAQ: readonly { q: string; a: React.ReactNode }[] = [
  { q: "C'est payant ?", a: "Non. Créer une fiche, une équipe ou une annonce est gratuit." },
  {
    q: "Faut-il un compte pour regarder ?",
    a: "Non. Les fiches, les équipes, les matchs et les tournois sont publics.",
  },
  {
    q: "D'où viennent mes stats ?",
    a: "Des matchs importés sur le Hub. Si aucun des tiens n'y est encore, ta fiche s'affiche sans stats.",
  },
  {
    q: "Mon Discord est-il visible ?",
    a: "Oui par défaut, pour qu'une équipe puisse te joindre. Tu peux le masquer dans tes paramètres.",
  },
  {
    q: "Puis-je faire retirer ma fiche ?",
    a: (
      <>
        Oui.{" "}
        <a
          href={DISCORD_INVITE}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-4 hover:text-[var(--accent)]"
        >
          Écris-nous sur Discord
        </a>{" "}
        pour demander son retrait ou son anonymisation.
      </>
    ),
  },
];

/** `<details>` natifs : la foire aux questions s'ouvre sans JavaScript. */
export default function LandingFaq() {
  return (
    <section aria-labelledby="ld-faq" className="ld-sec ld-wrap ld-two">
      <h2 id="ld-faq" className="ld-h2">
        Avant de te lancer.
      </h2>
      <div>
        {FAQ.map((f, i) => (
          <details key={f.q} className="ld-faq" open={i === 0}>
            <summary>
              {f.q}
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
            <p className="max-w-[640px] pb-6 text-pretty text-[var(--text-muted)]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
