import AgentIcon from "@/components/agent-icon";
import LandingLinks from "@/components/landing-links";
import { curvePoints, curveY, type CurveBox } from "@/lib/landing-core";
import { PLAYER } from "@/lib/landing-example";
import { fichePath } from "@/lib/slug";

const BOX: CurveBox = { width: 1200, height: 220, padding: 20, min: 0.6, max: 2.4 };
/** La performance moyenne, même repère que sur la vraie fiche joueur. */
const AVERAGE_RATING = 1;

function RatingCurve() {
  const ratings = PLAYER.maps.map((m) => m.rating);
  const points = curvePoints(ratings, BOX);
  const line = points.map((p) => `${p.x},${p.y}`).join(" ");
  const first = points[0];
  const last = points[points.length - 1];
  const ref = curveY(AVERAGE_RATING, BOX);

  return (
    <div className="mt-10">
      {/* Décoratif : chaque valeur est écrite dessous. */}
      <svg
        viewBox={`0 0 ${BOX.width} ${BOX.height}`}
        preserveAspectRatio="none"
        className="ld-curve"
        aria-hidden="true"
      >
        <polygon
          points={`${first.x},${BOX.height} ${line} ${last.x},${BOX.height}`}
          fill="var(--text)"
          fillOpacity="0.06"
        />
        <line
          x1="0"
          x2={BOX.width}
          y1={ref}
          y2={ref}
          stroke="var(--text-subtle)"
          strokeDasharray="4 6"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={line}
          fill="none"
          stroke="var(--text)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ul
        aria-label="Rating sur les cinq dernières cartes"
        className="grid grid-cols-5 border-t border-[var(--border)] pt-3.5 text-center"
      >
        {PLAYER.maps.map((m) => (
          <li key={`${m.name}-${m.versus}`} className="ld-t14">
            <span
              className={`ld-m block font-semibold ${m.rating === PLAYER.bestRating ? "text-[var(--accent)]" : ""}`}
            >
              {m.rating.toFixed(2)}
            </span>
            <span className="block text-[var(--text-muted)]">{m.name}</span>
            <span className="block text-[var(--text-muted)]">vs {m.versus}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Headline({ label, value, hot }: { label: string; value: string; hot?: boolean }) {
  return (
    <div>
      <dt className="ld-t14 text-[var(--text-muted)]">{label}</dt>
      <dd className={`ld-m ld-figure ${hot ? "text-[var(--accent)]" : ""}`}>{value}</dd>
    </div>
  );
}

/** Les trois blocs de détail sous la courbe : agents, cartes, profil de jeu. */
function Details() {
  return (
    <div className="ld-wrap mt-16 grid gap-x-14 gap-y-12 md:grid-cols-3">
      <div>
        <h3 className="font-semibold">Agents</h3>
        <ul className="mt-5 flex flex-col gap-3.5">
          {PLAYER.agents.map((a) => (
            <li key={a.name} className="flex items-center gap-3.5">
              <AgentIcon agent={a.name} size="h-10 w-10" />
              <span className="flex-1">{a.name}</span>
              <span className="ld-m">{a.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold">Victoires par carte</h3>
        <ul className="mt-5 flex flex-col gap-6">
          {PLAYER.records.map((r) => (
            <li key={r.name}>
              <div className="mb-2 flex justify-between">
                <span>{r.name}</span>
                <span className="ld-m">
                  {r.won}/{r.played}
                </span>
              </div>
              <div className="ld-bar" aria-hidden="true">
                <span style={{ width: `${(r.won / r.played) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold">Profil de jeu</h3>
        <dl className="mt-3">
          {PLAYER.profile.map((p) => (
            <div
              key={p.label}
              className="flex justify-between border-b border-[var(--border)] py-2.5 last:border-0"
            >
              <dt className="text-[var(--text-muted)]">{p.label}</dt>
              <dd className="ld-m">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** La ligne surlignée du scoreboard, devenue une page. */
export default function LandingPlayer() {
  return (
    <section aria-labelledby="ld-fiche" className="ld-sec">
      <div className="ld-wrap">
        <h2 id="ld-fiche" className="ld-h2">
          La ligne devient une fiche.
        </h2>
        <p className="ld-lede">
          Agents, cartes, rating, équipe : ce match et tous les autres, au même endroit, avec un
          lien à envoyer.
        </p>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 sm:mt-20">
          <div>
            <p className="ld-name">{PLAYER.pseudo}</p>
            <p className="mt-5 text-[var(--text-muted)]">
              {PLAYER.facts} Joue pour{" "}
              <span className="font-semibold text-white">{PLAYER.teamName}</span>.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-6 sm:flex sm:gap-x-12">
            <Headline label="Meilleure carte" value={PLAYER.bestRating.toFixed(2)} hot />
            <Headline label="Rating moyen" value={PLAYER.rating.toFixed(2)} />
            <Headline label="K/D" value={(PLAYER.kills / PLAYER.deaths).toFixed(2)} />
            <Headline label="Record de kills" value={String(PLAYER.bestKills)} />
          </dl>
        </div>
      </div>
      <RatingCurve />
      <Details />
      <div className="ld-wrap">
        <LandingLinks
          links={[
            {
              label: `Voir la fiche de ${PLAYER.pseudo}`,
              href: fichePath("joueurs", PLAYER.id, PLAYER.pseudo),
            },
            { label: "Tous les joueurs", href: "/joueurs" },
          ]}
        />
      </div>
    </section>
  );
}
