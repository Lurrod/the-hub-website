import LandingLinks from "@/components/landing-links";

/**
 * Annonces génériques, à dessein : prêter une recherche d'équipe à un vrai
 * joueur serait faux dès qu'il en trouve une, et publié sans son accord.
 */
const ADS = [
  {
    who: "Ton pseudo",
    what: "cherche une équipe",
    facts: "Ton rôle, ton âge, ton pays",
    kind: "LFT",
  },
  {
    who: "Ton équipe",
    what: "cherche un joueur",
    facts: "Les rôles recherchés, la taille du roster",
    kind: "LFP",
  },
  {
    who: "Coach ou manager",
    what: "cherche une équipe",
    facts: "Le type de compte remplace le rôle",
    kind: "LFT",
  },
] as const;

export default function LandingAds() {
  return (
    <section aria-labelledby="ld-annonces" className="ld-sec ld-wrap ld-two">
      <div>
        <h2 id="ld-annonces" className="ld-h2">
          Ton annonce mène à ta fiche.
        </h2>
        <p className="ld-lede">
          Passe en LFT, ou publie un LFP pour ton équipe. Les annonces se filtrent par rôle, pays et
          âge.
        </p>
        <LandingLinks links={[{ label: "Voir les annonces", href: "/lft" }]} />
      </div>
      <ul className="ld-ads">
        {ADS.map((a) => (
          <li key={a.who} className="flex items-center gap-4 px-5 py-[18px]">
            <span className="ld-ad-slot" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="ld-t18 block font-semibold">
                {a.who}{" "}
                <span className="ld-t14 block font-normal text-[var(--text-muted)] sm:inline">
                  {a.what}
                </span>
              </span>
              <span className="ld-t14 block text-[var(--text-muted)]">{a.facts}</span>
            </span>
            <span className="ld-t14 shrink-0 text-[var(--text-muted)]">{a.kind}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
