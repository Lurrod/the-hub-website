import AgentIcon from "@/components/agent-icon";
import LandingLinks from "@/components/landing-links";
import LandingLogo from "@/components/landing-logo";
import { MATCH, PLAYER, TOURNAMENT } from "@/lib/landing-example";
import { fichePath, matchFicheName } from "@/lib/slug";

type Line = (typeof MATCH.lines)[number];

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

/** Colonnes chiffrées ; `wide` : retirées sur téléphone, où trois tiennent. */
const COLS: readonly { key: string; cell: (l: Line) => string; wide?: boolean }[] = [
  { key: "R", cell: (l) => l.rating.toFixed(2) },
  { key: "ACS", cell: (l) => String(l.acs) },
  { key: "K/D/A", cell: (l) => `${l.k}/${l.d}/${l.a}` },
  { key: "+/−", cell: (l) => signed(l.k - l.d), wide: true },
  { key: "KAST", cell: (l) => `${l.kast}%`, wide: true },
  { key: "ADR", cell: (l) => String(l.adr), wide: true },
  { key: "FK", cell: (l) => String(l.fk), wide: true },
  { key: "FD", cell: (l) => String(l.fd), wide: true },
];

/**
 * La photo d'écran qu'on poste après un match : reconstituée avec les vrais
 * chiffres, floue et de travers exprès. Tout son contenu est décoratif — il
 * est redit, lisible, dans le tableau qui la recouvre.
 */
function Screenshot() {
  const byScore = [...MATCH.lines].sort((a, b) => b.acs - a.acs);
  return (
    <div className="ld-shot">
      <div className="ld-shot-frame" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MATCH.background} alt="" decoding="async" className="ld-shot-bg" />
        <div className="ld-shot-screen ld-m">
          <div className="ld-shot-score">
            {MATCH.teamA.score}&nbsp; {MATCH.teamB.score}
          </div>
          {byScore.map((l) => (
            <div key={l.pseudo} className="ld-shot-row">
              <span>{l.pseudo}</span>
              <span>{l.acs}</span>
              <span>
                {l.k} {l.d} {l.a}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="ld-t14 text-[var(--text-muted)]">La capture postée</p>
    </div>
  );
}

function Board() {
  return (
    <div className="ld-board">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 p-5">
        <div className="ld-t18 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-semibold">
          <LandingLogo src={MATCH.teamA.logo} size={28} />
          <span>{MATCH.teamA.label}</span>
          <span className="ld-m ld-t24 text-[var(--accent)]">{MATCH.teamA.score}</span>
          <span className="ld-m ld-t24 text-[var(--text-muted)]">{MATCH.teamB.score}</span>
          <span className="font-medium text-[var(--text-muted)]">{MATCH.teamB.name}</span>
          <LandingLogo src={MATCH.teamB.logo} size={28} />
        </div>
        <span className="ld-t14 text-[var(--text-muted)]">{MATCH.facts}</span>
      </div>
      <table className="ld-table">
        <thead>
          <tr>
            <th scope="col">Joueur</th>
            {COLS.map((c) => (
              <th key={c.key} scope="col" className={c.wide ? "ld-wide" : undefined}>
                {c.key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MATCH.lines.map((l) => (
            <tr key={l.pseudo} data-me={l.pseudo === PLAYER.pseudo ? "" : undefined}>
              <th scope="row">
                <span className="flex items-center gap-2 sm:gap-3">
                  <AgentIcon agent={l.agent} size="h-6 w-6 sm:h-[30px] sm:w-[30px]" />
                  {l.pseudo}
                </span>
              </th>
              {COLS.map((c) => (
                <td key={c.key} className={c.wide ? "ld-m ld-wide" : "ld-m"}>
                  {c.cell(l)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Le même match deux fois : le scoreboard, et derrière lui la capture qu'il
 * remplace. Le scoreboard vient en premier : c'est lui qu'on doit voir en
 * arrivant, pas la photo floue.
 */
export default function LandingScene() {
  return (
    <section aria-label="Un match, de la capture au scoreboard" className="ld-wrap pt-10 sm:pt-14">
      <p className="ld-t14 mb-4 text-balance text-[var(--text-muted)]">
        Exemple réel : {TOURNAMENT.name}, {MATCH.date}
      </p>
      <div className="ld-scene">
        <Board />
        <Screenshot />
      </div>
      <p className="mt-6 max-w-[620px] text-pretty text-[var(--text-muted)]">
        Sur la fiche de {PLAYER.pseudo}, il y a ce match, et aussi une carte à{" "}
        <span className="ld-m text-white">{PLAYER.bestRating.toFixed(2)}</span> de rating.
      </p>
      <LandingLinks
        links={[
          {
            label: "Voir ce match",
            href: fichePath("matchs", MATCH.id, matchFicheName(MATCH.teamA.name, MATCH.teamB.name)),
          },
          { label: "Tous les matchs", href: "/matchs" },
        ]}
      />
    </section>
  );
}
