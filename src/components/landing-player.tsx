import AgentDonut from "@/components/charts/agent-donut";
import LandingLinks from "@/components/landing-links";
import { agentIconUrl } from "@/lib/agents";
import { PLAYER } from "@/lib/landing-example";
import { fichePath } from "@/lib/slug";

type PlayedMap = (typeof PLAYER.maps)[number];

const FIGURES: readonly { label: string; value: string; sub: string; best?: boolean }[] = [
  {
    label: "Meilleure carte",
    value: PLAYER.bestRating.toFixed(2),
    sub: "de rating",
    best: true,
  },
  {
    label: "Rating moyen",
    value: PLAYER.rating.toFixed(2),
    sub: `sur ${PLAYER.maps.length} cartes`,
  },
  {
    label: "K/D",
    value: (PLAYER.kills / PLAYER.deaths).toFixed(2),
    sub: `${PLAYER.kills} kills, ${PLAYER.deaths} morts`,
  },
  { label: "ACS moyen", value: String(PLAYER.acs), sub: "par carte" },
  { label: "Record", value: String(PLAYER.bestKills), sub: "kills sur une carte" },
];

function Figures() {
  return (
    <dl className="ld-figures">
      {FIGURES.map((f) => (
        <div key={f.label}>
          <dt className="ld-t14 text-[var(--text-muted)]">{f.label}</dt>
          <dd className={`ld-m ld-figure ${f.best ? "text-[var(--accent)]" : ""}`}>{f.value}</dd>
          <dd className="ld-t14 text-[var(--text-muted)]">{f.sub}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Une carte jouée. Remplace la courbe de rating : cinq points reliés ne
 * disaient ni sur quoi, ni avec quel agent, ni si c'était gagné.
 */
function MapCard({ map }: { map: PlayedMap }) {
  const best = map.rating === PLAYER.bestRating;
  return (
    <li className="ld-map">
      {/* Décoratif : l'agent est nommé dessous. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={agentIconUrl(map.agent)} alt="" loading="lazy" decoding="async" />
      <div className="ld-map-body">
        <p className={`ld-m ld-map-rating ${best ? "text-[var(--accent)]" : ""}`}>
          {map.rating.toFixed(2)}
        </p>
        <p className="font-semibold">
          {map.name} <span className="font-normal text-[var(--text-muted)]">vs {map.versus}</span>
        </p>
        <p className="ld-t14 text-[var(--text-muted)]">
          {map.agent}, <span className="ld-m">{`${map.k}/${map.d}/${map.a}`}</span>
        </p>
        {/* Le mot porte le résultat, la couleur ne fait que l'appuyer. */}
        <p
          className={`ld-t14 font-semibold ${
            map.won ? "text-[var(--success)]" : "text-[var(--destructive)]"
          }`}
        >
          {map.won ? "Victoire" : "Défaite"}
        </p>
      </div>
    </li>
  );
}

const RING = { size: 120, radius: 52, width: 10 };

/** Part en anneau. `pathLength` ramène le tour à 100 : le tiret est le pourcentage. */
function Ring({ label, pct }: { label: string; pct: number }) {
  const center = RING.size / 2;
  const circle = {
    cx: center,
    cy: center,
    r: RING.radius,
    fill: "none",
    strokeWidth: RING.width,
  };
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="relative w-full max-w-[148px]">
        <svg viewBox={`0 0 ${RING.size} ${RING.size}`} className="block w-full" aria-hidden="true">
          <circle {...circle} stroke="var(--card-hover)" />
          <circle
            {...circle}
            stroke="var(--text)"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${pct} 100`}
            transform={`rotate(-90 ${center} ${center})`}
          />
        </svg>
        <span className="ld-m ld-ring-value">{pct}%</span>
      </div>
      <p className="ld-t14 text-pretty text-[var(--text-muted)]">{label}</p>
    </div>
  );
}

/** La ligne surlignée du scoreboard, devenue une page. */
export default function LandingPlayer() {
  return (
    <section aria-labelledby="ld-fiche" className="ld-sec ld-wrap">
      <h2 id="ld-fiche" className="ld-h2">
        La ligne devient une fiche.
      </h2>
      <p className="ld-lede">
        Agents, cartes, rating, équipe : ce match et tous les autres, au même endroit, avec un lien
        à envoyer.
      </p>

      <p className="ld-name mt-12 sm:mt-20">{PLAYER.pseudo}</p>
      <p className="mt-5 text-[var(--text-muted)]">
        {PLAYER.facts} Joue pour <span className="font-semibold text-white">{PLAYER.teamName}</span>
        .
      </p>
      <Figures />

      <h3 className="ld-sub">Ses cinq dernières cartes</h3>
      <ul className="ld-maps">
        {PLAYER.maps.map((m) => (
          <MapCard key={`${m.name}-${m.versus}`} map={m} />
        ))}
      </ul>

      <div className="ld-two mt-16">
        <div>
          <h3 className="ld-sub-flat">Agents joués</h3>
          {/* `ld-real` : le vrai composant de la fiche joueur, à sa taille réelle. */}
          <div className="ld-real mt-6">
            <AgentDonut agents={[...PLAYER.agents]} totalMaps={PLAYER.maps.length} stacked />
          </div>
        </div>
        <div>
          <h3 className="ld-sub-flat">Profil de jeu</h3>
          <div className="mt-6 grid grid-cols-3 gap-4 sm:gap-8">
            {PLAYER.profile.map((p) => (
              <Ring key={p.label} label={p.label} pct={p.pct} />
            ))}
          </div>
        </div>
      </div>

      <LandingLinks
        links={[
          {
            label: `Voir la fiche de ${PLAYER.pseudo}`,
            href: fichePath("joueurs", PLAYER.id, PLAYER.pseudo),
          },
          { label: "Tous les joueurs", href: "/joueurs" },
        ]}
      />
    </section>
  );
}
