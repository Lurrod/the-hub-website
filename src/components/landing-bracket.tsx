import LandingLinks from "@/components/landing-links";
import LandingLogo from "@/components/landing-logo";
import { BRACKET, FOLLOWED_TEAM, PLAYER, TOURNAMENT, type Bout } from "@/lib/landing-example";
import { fichePath } from "@/lib/slug";

const { top, bottom } = BRACKET.final;
const CHAMPION = top.score > bottom.score ? top.name : bottom.name;

function BoutCard({ bout, final = false }: { bout: Bout; final?: boolean }) {
  const sides = [bout.top, bout.bottom];
  const bestScore = Math.max(bout.top.score, bout.bottom.score);
  const hasFollowed = sides.some((s) => s.name === FOLLOWED_TEAM);
  return (
    <div
      className="ld-bout"
      data-final={final ? "" : undefined}
      data-followed={hasFollowed ? "" : undefined}
    >
      {sides.map((side) => {
        const won = side.score === bestScore;
        const followed = side.name === FOLLOWED_TEAM;
        return (
          <div key={side.name} data-won={won ? "" : undefined}>
            <span className="flex min-w-0 items-center gap-2">
              <LandingLogo src={side.logo} size={20} />
              <span className="truncate">{side.name}</span>
            </span>
            <span className={`ld-m ${followed ? "text-[var(--accent-2)]" : ""}`}>{side.score}</span>
          </div>
        );
      })}
    </div>
  );
}

type Stroke = { d: string; tone: "idle" | "followed" | "champion" };

const STROKES = {
  idle: "var(--border-strong)",
  followed: "var(--accent)",
  champion: "var(--text-muted)",
} as const;

/**
 * Traits entre deux tours. Repère de 10 × 8, étiré à la hauteur du bracket :
 * quatre cases se centrent à 1, 3, 5, 7, deux à 2 et 6, une à 4.
 */
function Connectors({ paths }: { paths: readonly Stroke[] }) {
  return (
    <svg viewBox="0 0 10 8" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
      {paths.map((p) => (
        <path
          key={p.d}
          d={p.d}
          fill="none"
          stroke={STROKES[p.tone]}
          strokeWidth={p.tone === "idle" ? 1.5 : 2}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

const TO_SEMIS: readonly Stroke[] = [
  { d: "M0 3H5V2M0 7H5V6", tone: "idle" },
  { d: "M0 5H5V6H10", tone: "followed" },
  { d: "M0 1H5V2H10", tone: "champion" },
];
const TO_FINAL: readonly Stroke[] = [
  { d: "M0 6H5V4", tone: "idle" },
  { d: "M0 2H5V4H10", tone: "champion" },
];

export default function LandingBracket() {
  return (
    <section aria-labelledby="ld-tournoi" className="ld-sec ld-wrap">
      <h2 id="ld-tournoi" className="ld-h2">
        De l&apos;inscription à la finale.
      </h2>
      <p className="ld-lede">
        Poules, simple ou double élimination. Inscriptions, bracket et résultats sur une même page
        publique.
      </p>
      <div className="mb-7 mt-10 flex items-center gap-3.5 sm:mt-[4.5rem]">
        <LandingLogo src={TOURNAMENT.logo} size={48} />
        <div>
          <p className="ld-t18 font-semibold">{TOURNAMENT.name}</p>
          <p className="ld-t14 text-[var(--text-muted)]">{TOURNAMENT.facts}</p>
        </div>
      </div>
      {/* `tabIndex` : sur téléphone l'arbre défile dans son cadre, il doit
          rester atteignable au clavier (axe scrollable-region-focusable). */}
      <div
        className="scroll-accent overflow-x-auto pb-2"
        tabIndex={0}
        role="region"
        aria-label={`Bracket du ${TOURNAMENT.name}, défilement horizontal`}
      >
        <div className="ld-bracket">
          <div className="ld-round">
            {BRACKET.quarters.map((b) => (
              <BoutCard key={b.top.name} bout={b} />
            ))}
          </div>
          <Connectors paths={TO_SEMIS} />
          <div className="ld-round">
            {BRACKET.semis.map((b) => (
              <BoutCard key={b.top.name} bout={b} />
            ))}
          </div>
          <Connectors paths={TO_FINAL} />
          <div className="ld-round">
            <BoutCard bout={BRACKET.final} final />
          </div>
        </div>
      </div>
      <p className="ld-t14 mt-5 text-pretty text-[var(--text-muted)]">
        En orange, le parcours de {FOLLOWED_TEAM}, l&apos;équipe de {PLAYER.pseudo}, jusqu&apos;à la
        demi-finale. En clair, celui de {CHAMPION}, qui remporte le tournoi.
      </p>
      <LandingLinks
        links={[
          { label: "Voir ce tournoi", href: fichePath("tournois", TOURNAMENT.id, TOURNAMENT.name) },
          { label: "Tous les tournois", href: "/tournois" },
          { label: "Classements Premier", href: "/premier" },
        ]}
      />
    </section>
  );
}
