import FormeFrieze from "@/components/charts/forme-frieze";
import LandingLinks from "@/components/landing-links";
import LandingLogo from "@/components/landing-logo";
import { TEAM, TEAM_FORM } from "@/lib/landing-example";
import { fichePath } from "@/lib/slug";

export default function LandingTeam() {
  return (
    <section aria-labelledby="ld-equipe" className="ld-sec ld-wrap ld-two">
      <div>
        <h2 id="ld-equipe" className="ld-h2">
          Ton équipe se gère entre vous.
        </h2>
        <p className="ld-lede">
          Le manager invite, le joueur accepte. Rôles et départs se règlent dans la gestion de
          l&apos;équipe.
        </p>
      </div>
      <div>
        <div className="flex items-center gap-3.5 pb-5">
          <LandingLogo src={TEAM.logo} size={48} />
          <p className="ld-team">{TEAM.name}</p>
        </div>
        <ul className="border-b border-[var(--border)]">
          {TEAM.members.map((m) => (
            <li
              key={m.pseudo}
              className="flex items-center gap-4 border-t border-[var(--border)] py-[15px]"
            >
              <span className="ld-t18 flex-1 font-semibold">{m.pseudo}</span>
              <span className="text-[var(--text-muted)]">{m.facts}</span>
            </li>
          ))}
        </ul>
        <h3 className="mt-9 font-semibold">Forme récente</h3>
        {/* `ld-real` : la vraie frise de la fiche équipe, à sa taille réelle. */}
        <div className="ld-real mt-4">
          <FormeFrieze forme={TEAM_FORM} teamName={TEAM.name} />
        </div>
        <LandingLinks
          links={[
            { label: `Voir ${TEAM.name}`, href: fichePath("equipes", TEAM.id, TEAM.name) },
            { label: "Toutes les équipes", href: "/equipes" },
          ]}
        />
      </div>
    </section>
  );
}
