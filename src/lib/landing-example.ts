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

import { construireForme, type MatchSource } from "@/lib/forme-recente-core";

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
  acs: 232,
  /** Les cinq cartes de sa fiche, de la plus ancienne à la plus récente. */
  maps: [
    { name: "Lotus", versus: "BL", agent: "Vyse", rating: 1.08, k: 13, d: 12, a: 3, won: true },
    { name: "Lotus", versus: "PuR", agent: "Vyse", rating: 0.79, k: 12, d: 14, a: 1, won: false },
    { name: "Summit", versus: "RLT", agent: "Sage", rating: 0.85, k: 12, d: 14, a: 4, won: false },
    { name: "Summit", versus: "SA", agent: "Jett", rating: 1.22, k: 14, d: 8, a: 0, won: true },
    { name: "Bind", versus: "JML", agent: "Reyna", rating: 2.18, k: 32, d: 11, a: 5, won: true },
  ],
  agents: [
    { agent: "Vyse", maps: 2, pct: 40 },
    { agent: "Jett", maps: 1, pct: 20 },
    { agent: "Reyna", maps: 1, pct: 20 },
    { agent: "Sage", maps: 1, pct: 20 },
  ],
  profile: [
    { label: "KAST", pct: 73 },
    { label: "Duels d'entry gagnés", pct: 64 },
    { label: "Tirs à la tête", pct: 34 },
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
} as const;

/** Les douze dernières rencontres de l'équipe, de la plus récente à la plus ancienne. */
const TEAM_MATCHES: readonly MatchSource[] = (
  [
    ["cmw7dozvs0drlhilry5e6nmqd", "2026-11-07T20:15:00Z", "X6", "x6", 9, 13],
    ["cmw7dozsl0dr7hilraeknloom", "2026-11-07T18:15:00Z", "STS", "sts", 13, 7],
    ["cmvxdgwlu08sihilry847vbmq", "2026-10-31T20:15:00Z", "BZL", "bzl", 14, 12],
    ["cmvwubog705ruhilr36eyzxt5", "2026-10-31T18:15:00Z", "HooK", "hook", 13, 4],
    ["cmvot0duq049yhilru3onp787", "2026-10-24T19:15:00Z", "RB", "rb", 3, 13],
    ["cmvot0dy804achilrdtuby2er", "2026-10-24T17:15:00Z", "BH", "bh", 13, 11],
    ["cmu8q6k9b00ephijxkty83sow", "2026-09-19T17:15:00Z", "ARK", "ark", 11, 13],
    ["cmu8j0dj70013hi7g52qmpr4i", "2026-09-19T01:00:00Z", "NC", "nc", 20, 26],
    ["cmu7dphee005lhi04gzh2u4lg", "2026-09-18T12:00:00Z", "SVV", null, 13, 6],
    ["cmtyrzrwz01i9hixxpta3zgwv", "2026-09-12T17:15:00Z", "ARK", "ark", 13, 7],
    ["cmtotww8o00bshiucqi9xr31m", "2026-09-05T17:15:00Z", "NC", "nc", 13, 8],
    ["cmtevoo3g01ydhiwhrka7dqg6", "2026-08-29T19:15:00Z", "CG", "cg", 8, 13],
  ] as const
).map(([id, date, tag, logo, pour, contre]) => ({
  id,
  date: new Date(date),
  teamAId: TEAM.id,
  teamBId: tag,
  scoreA: pour > contre ? 1 : 0,
  scoreB: pour > contre ? 0 : 1,
  winnerId: pour > contre ? TEAM.id : tag,
  teamA: { tag: "HLT", logo: TEAM.logo },
  teamB: { tag, logo: logo && `/landing/${logo}.webp` },
  maps: [{ scoreA: pour, scoreB: contre }],
}));

/** Passée par la même fonction que la fiche équipe : même lecture, même calcul. */
export const TEAM_FORM = construireForme(TEAM_MATCHES, TEAM.id);
