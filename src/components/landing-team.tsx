import LandingLinks from "@/components/landing-links";
import LandingLogo from "@/components/landing-logo";
import { formBars, formRecord } from "@/lib/landing-core";
import { TEAM } from "@/lib/landing-example";
import { fichePath } from "@/lib/slug";

const BOX = { width: 120, height: 100, gap: 4 };

function Form() {
  const { wins, losses } = formRecord(TEAM.form);
  return (
    <div className="mt-9">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-semibold">Forme récente</h3>
        <span className="ld-m ld-t14 text-[var(--text-muted)]">
          {wins} V, {losses} D
        </span>
      </div>
      {/* Le sens (haut ou bas) porte le résultat ; la couleur ne fait que
          l'appuyer, elle n'est jamais seule à le dire. */}
      <svg
        viewBox={`0 0 ${BOX.width} ${BOX.height}`}
        preserveAspectRatio="none"
        className="mt-3 block h-[150px] w-full"
        role="img"
        aria-label={`Écart de rounds sur ${TEAM.form.length} rencontres : ${wins} victoires, ${losses} défaites`}
      >
        {formBars(TEAM.form, BOX).map((b) => (
          <rect
            key={b.x}
            x={b.x}
            y={b.y}
            width={b.width}
            height={b.height}
            fill={b.win ? "var(--text)" : "var(--text-subtle)"}
            fillOpacity={b.win ? 1 : 0.6}
          />
        ))}
        <line
          x1="0"
          x2={BOX.width}
          y1={BOX.height / 2}
          y2={BOX.height / 2}
          stroke="var(--text-subtle)"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <p className="ld-t14 mt-2 flex justify-between text-[var(--text-muted)]">
        <span>{TEAM.formFrom}</span>
        <span>Écart de rounds</span>
        <span>{TEAM.formTo}</span>
      </p>
    </div>
  );
}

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
        <Form />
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
