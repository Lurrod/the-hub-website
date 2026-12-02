/**
 * L'exemple que raconte la landing : le Playoff Premier Invite V26A4, suivi
 * depuis un joueur, pAstek (HL Tauri eSports).
 *
 * Chiffres relevés sur les fiches publiques le 2 décembre 2026, puis figés. La
 * vitrine ne lit pas la base : branchée dessus, elle changeait de visage à
 * chaque import et devenait vide dès que le site n'était plus alimenté.
 *
 * Le choix du joueur n'est pas celui du MVP : Paingu domine la finale mais n'a
 * pas de fiche, et « la ligne devient une fiche » aurait été faux.
 */

type Team = { name: string; logo: string };
type Side = Team & { score: number };
export type Bout = { top: Side; bottom: Side };

const LYOST: Team = { name: "Lyost", logo: "/landing/lyost.webp" };
const EMPORX: Team = { name: "EmporX Esports", logo: "/landing/emporx.webp" };
const SILENT: Team = { name: "SilentAscencion", logo: "/landing/silentascencion.webp" };
const RANK: Team = { name: "Rank OuiiiiiN", logo: "/landing/rank1.webp" };
const TAURI: Team = { name: "HL Tauri eSports", logo: "/landing/hltauri.webp" };
const BLUE_LOCK: Team = { name: "Blue Lock", logo: "/landing/bluelock.webp" };
const PUR: Team = { name: "PuR Esport", logo: "/landing/pur.webp" };
const ROULETTE: Team = { name: "RouLeTTe", logo: "/landing/roulette.webp" };

const bout = (a: Team, scoreA: number, b: Team, scoreB: number): Bout => ({
  top: { ...a, score: scoreA },
  bottom: { ...b, score: scoreB },
});

export const TOURNAMENT = {
  id: "cmssw6ubl0001hins78qigk89",
  name: "Playoff Premier Invite V26A4",
  logo: "/landing/premier-invite.webp",
  facts: "Huit équipes, 15 et 16 août 2026",
} as const;

export const BRACKET = {
  quarters: [
    bout(LYOST, 13, EMPORX, 5),
    bout(SILENT, 13, RANK, 6),
    bout(TAURI, 13, BLUE_LOCK, 6),
    bout(PUR, 13, ROULETTE, 5),
  ],
  semis: [bout(LYOST, 13, SILENT, 9), bout(TAURI, 6, PUR, 13)],
  final: bout(LYOST, 2, PUR, 0),
} as const;

/** Équipe dont le parcours est suivi en clair dans le bracket. */
export const FOLLOWED_TEAM = TAURI.name;

/** Quart de finale HL Tauri – Blue Lock, côté HL Tauri. */
export const MATCH = {
  id: "cmsurgnwr002ehixw2ushk0yr",
  /** `label` : le nom entier passe à la ligne à côté du score sur téléphone. */
  teamA: { ...TAURI, label: "HL Tauri", score: 13 },
  teamB: { ...BLUE_LOCK, score: 6 },
  facts: "Lotus, quart de finale",
  date: "15 août 2026",
  background: "/valorant/maps/lotus.webp",
  lines: [
    {
      pseudo: "Fenzea",
      agent: "Raze",
      rating: 1.36,
      acs: 248,
      k: 17,
      d: 12,
      a: 3,
      kast: 84,
      adr: 170,
      fk: 1,
      fd: 4,
    },
    {
      pseudo: "Izrx",
      agent: "Neon",
      rating: 1.27,
      acs: 299,
      k: 18,
      d: 16,
      a: 8,
      kast: 74,
      adr: 182,
      fk: 5,
      fd: 4,
    },
    {
      pseudo: "GWIDOW",
      agent: "Fade",
      rating: 1.16,
      acs: 213,
      k: 16,
      d: 11,
      a: 4,
      kast: 68,
      adr: 127,
      fk: 1,
      fd: 2,
    },
    {
      pseudo: "pAstek",
      agent: "Vyse",
      rating: 1.08,
      acs: 190,
      k: 13,
      d: 12,
      a: 3,
      kast: 79,
      adr: 133,
      fk: 1,
      fd: 0,
    },
    {
      pseudo: "Ruskof",
      agent: "Omen",
      rating: 0.93,
      acs: 175,
      k: 12,
      d: 12,
      a: 10,
      kast: 63,
      adr: 120,
      fk: 0,
      fd: 1,
    },
  ],
} as const;

export const PLAYER = {
  id: "cmsoo8wbs000phijllvtlt173",
  pseudo: "pAstek",
  facts: "Sentinelle, 21 ans, France.",
  teamName: TAURI.name,
  rating: 1.22,
  kills: 83,
  deaths: 59,
  bestKills: 32,
  bestRating: 2.18,
  /** Les cinq cartes de sa fiche, de la plus ancienne à la plus récente. */
  maps: [
    { name: "Lotus", versus: "BL", rating: 1.08 },
    { name: "Lotus", versus: "PuR", rating: 0.79 },
    { name: "Summit", versus: "RLT", rating: 0.85 },
    { name: "Summit", versus: "SA", rating: 1.22 },
    { name: "Bind", versus: "JML", rating: 2.18 },
  ],
  agents: [
    { name: "Vyse", pct: 40 },
    { name: "Jett", pct: 20 },
    { name: "Reyna", pct: 20 },
    { name: "Sage", pct: 20 },
  ],
  records: [
    { name: "Bind", won: 1, played: 1 },
    { name: "Lotus", won: 1, played: 2 },
    { name: "Summit", won: 1, played: 2 },
  ],
  profile: [
    { label: "ACS moyen", value: "232" },
    { label: "KAST", value: "73%" },
    { label: "Duels d'entry gagnés", value: "64%" },
    { label: "Tirs à la tête", value: "34%" },
  ],
} as const;

export const TEAM = {
  ...TAURI,
  id: "cmsomw7c80005hijlp5gozhet",
  members: [
    { pseudo: "pAstek", facts: "Joueur, France" },
    { pseudo: "GWIDOW", facts: "Joueur, Algérie" },
    { pseudo: "Blizz", facts: "Staff, France" },
  ],
  /** Écart de rounds sur les douze dernières rencontres, dans l'ordre. */
  form: [-5, 5, 6, 7, -6, -2, 2, -10, 9, 2, 6, -4],
  formFrom: "29 août",
  formTo: "7 novembre",
} as const;
