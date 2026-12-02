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

/** Rating qui remplit la jauge d'une ligne : un peu au-dessus du meilleur affiché. */
const FULL_RATING = 2.4;

/**
 * Une carte jouée, sur une ligne. Remplace la courbe de rating : cinq points
 * reliés ne disaient ni sur quoi, ni avec quel agent, ni si c'était gagné.
 */
function MapRow({ map }: { map: PlayedMap }) {
  const best = map.rating === PLAYER.bestRating;
  return (
    <li className="ld-map">
      {/* Décoratif : l'agent est nommé à côté. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={agentIconUrl(map.agent)} alt="" loading="lazy" decoding="async" />
      <div className="min-w-0">
        <p className="truncate font-semibold">
          {map.name} <span className="font-normal text-[var(--text-muted)]">vs {map.versus}</span>
        </p>
        <p className="ld-t14 truncate text-[var(--text-muted)]">
          {map.agent}, <span className="ld-m">{`${map.k}/${map.d}/${map.a}`}</span>
        </p>
      </div>
      {/* Le mot porte le résultat, la couleur ne fait que l'appuyer. */}
      <p
        className={`ld-t14 font-semibold ${
          map.won ? "text-[var(--success)]" : "text-[var(--destructive)]"
        }`}
      >
        {map.won ? "Victoire" : "Défaite"}
      </p>
      <div className="ld-map-rating">
        <span className={`ld-m ld-t24 font-semibold ${best ? "text-[var(--accent)]" : ""}`}>
          {map.rating.toFixed(2)}
        </span>
        <span className="ld-map-bar" aria-hidden="true">
          <span
            style={{
              width: `${(map.rating / FULL_RATING) * 100}%`,
              background: best ? "var(--accent)" : "var(--text)",
            }}
          />
        </span>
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
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="relative w-full max-w-[104px]">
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
      <div className="ld-head">
        <h2 id="ld-fiche" className="ld-h2">
          La ligne devient une fiche.
        </h2>
        <p className="ld-lede">
          Agents, cartes, rating, équipe : ce match et tous les autres, au même endroit, avec un
          lien à envoyer.
        </p>
      </div>

      {/* Le pseudo tient la ligne des chiffres : à 188 px il prenait un écran à
          lui seul et repoussait les stats qu'il annonce. */}
      <div className="ld-ident">
        <div>
          <p className="ld-name">{PLAYER.pseudo}</p>
          <p className="ld-t14 mt-2 text-[var(--text-muted)]">{PLAYER.facts}</p>
          <p className="ld-t14 font-semibold">{PLAYER.teamName}</p>
        </div>
        <Figures />
      </div>

      <div className="ld-fiche">
        <div className="flex flex-col">
          <h3 className="ld-sub">Ses cinq dernières cartes</h3>
          <ul className="ld-maps">
            {PLAYER.maps.map((m) => (
              <MapRow key={`${m.name}-${m.versus}`} map={m} />
            ))}
          </ul>
        </div>
        <div className="ld-charts">
          <div>
            <h3 className="ld-sub">Agents joués</h3>
            {/* `ld-real` : le vrai composant de la fiche joueur, à sa taille réelle. */}
            <div className="ld-real mt-4">
              <AgentDonut agents={[...PLAYER.agents]} totalMaps={PLAYER.maps.length} />
            </div>
          </div>
          <div>
            <h3 className="ld-sub">Profil de jeu</h3>
            <div className="ld-rings">
              {PLAYER.profile.map((p) => (
                <Ring key={p.label} label={p.label} pct={p.pct} />
              ))}
            </div>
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
