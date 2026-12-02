import LandingCta, { type LandingCtaProps } from "@/components/landing-cta";

/**
 * Première section de la landing : la promesse et le geste, rien d'autre.
 *
 * Le texte vient avant le visuel à toutes les largeurs. La carte tactique
 * qu'il remplace passait au-dessus du titre sous 1024 px et repoussait le
 * bouton sous le premier écran : 771 px de haut pour 664 visibles.
 */
export default function LandingHero(props: LandingCtaProps) {
  return (
    <section className="relative isolate">
      <div className="ld-grain" aria-hidden="true" />
      <div className="ld-wrap pt-12 sm:pt-[4.5rem]">
        <p className="ld-sign text-[var(--text-muted)]">Fait par des gens du T3, pour le T3</p>
        <h1 className="ld-display mt-5 max-w-[1000px]">
          Tes matchs méritent mieux qu&apos;un screenshot.
        </h1>
        <p className="ld-hero-lede mt-7 max-w-[560px] text-pretty text-[var(--text-muted)]">
          Ta fiche, ton équipe et tes tournois Valorant, sur une page que tu peux montrer. Pour le
          Tier 3 francophone.
        </p>
        <div className="mt-9">
          <LandingCta {...props} />
        </div>
      </div>
    </section>
  );
}
