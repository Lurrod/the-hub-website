import LandingCta, { type LandingCtaProps } from "@/components/landing-cta";

const STEPS = [
  { t: "Connecte Discord", d: "C'est ton compte. Aucun mot de passe à créer." },
  { t: "Complète ton profil", d: "Joueur, coach ou manager. Rôle, pays, réseaux." },
  {
    t: "Lie ton Riot ID",
    d: "Les matchs importés sur le Hub où tu as joué rejoignent ta fiche.",
  },
] as const;

/** Le parcours d'inscription, tel que l'enchaîne `/onboarding`. */
export default function LandingSteps(props: LandingCtaProps) {
  return (
    <section aria-labelledby="ld-etapes" className="ld-sec ld-wrap">
      <h2 id="ld-etapes" className="ld-h2">
        Ta fiche en trois étapes.
      </h2>
      <ol className="mt-10 border-b border-[var(--border)] sm:mt-[4.5rem]">
        {STEPS.map((s) => (
          <li key={s.t} className="ld-step">
            <h3 className="ld-h3">{s.t}</h3>
            <p className="text-pretty text-[var(--text-muted)]">{s.d}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <LandingCta {...props} />
      </div>
    </section>
  );
}
