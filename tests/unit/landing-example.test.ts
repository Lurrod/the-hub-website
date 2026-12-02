import { describe, expect, it } from "vitest";
import { FAQ } from "@/lib/landing-faq";
import { BRACKET, MATCH, PLAYER, TEAM, TEAM_FORM, type Bout } from "@/lib/landing-example";

/**
 * Les exemples de la landing sont recopiés à la main depuis les fiches
 * publiques : une faute de frappe s'y verrait d'autant plus que chaque chiffre
 * est vérifiable en un clic. On contrôle ce qui se recoupe.
 */
describe("exemple figé de la landing", () => {
  const sum = (pick: (m: (typeof PLAYER.maps)[number]) => number) =>
    PLAYER.maps.reduce((s, m) => s + pick(m), 0);

  it("le joueur mis en avant figure sur le scoreboard, avec la même ligne que sur sa fiche", () => {
    const line = MATCH.lines.find((l) => l.pseudo === PLAYER.pseudo);
    expect(line).toMatchObject({ rating: 1.08, k: 13, d: 12, a: 3, agent: "Vyse" });
    expect(PLAYER.maps[0]).toMatchObject({ rating: 1.08, k: 13, d: 12, a: 3, agent: "Vyse" });
  });

  it("le rating moyen est celui des cartes montrées", () => {
    expect((sum((m) => m.rating) / PLAYER.maps.length).toFixed(2)).toBe(PLAYER.rating.toFixed(2));
  });

  it("les kills et les morts sont le total des cartes montrées", () => {
    expect(sum((m) => m.k)).toBe(PLAYER.kills);
    expect(sum((m) => m.d)).toBe(PLAYER.deaths);
    expect((PLAYER.kills / PLAYER.deaths).toFixed(2)).toBe("1.41");
  });

  it("les records cités sont bien les plus hauts", () => {
    expect(PLAYER.bestRating).toBe(Math.max(...PLAYER.maps.map((m) => m.rating)));
    expect(PLAYER.bestKills).toBe(Math.max(...PLAYER.maps.map((m) => m.k)));
  });

  it("l'anneau d'agents reprend les agents des cartes", () => {
    for (const a of PLAYER.agents) {
      expect(PLAYER.maps.filter((m) => m.agent === a.agent)).toHaveLength(a.maps);
    }
    expect(PLAYER.agents.reduce((s, a) => s + a.pct, 0)).toBe(100);
  });

  it("la forme de l'équipe totalise douze rencontres", () => {
    expect(TEAM_FORM.matchs).toHaveLength(12);
    expect(TEAM_FORM).toMatchObject({
      victoires: 7,
      defaites: 5,
      nuls: 0,
      serie: -1,
      ecartMax: 10,
    });
  });

  it("la forme se lit de la plus ancienne à la plus récente", () => {
    const times = TEAM_FORM.matchs.map((m) => m.date?.getTime() ?? 0);
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });

  it("chaque vainqueur se retrouve au tour suivant", () => {
    const winner = (b: Bout) => (b.top.score > b.bottom.score ? b.top.name : b.bottom.name);
    const names = (bs: readonly Bout[]) => bs.flatMap((b) => [b.top.name, b.bottom.name]);
    expect(names(BRACKET.semis)).toEqual(BRACKET.quarters.map(winner));
    expect(names([BRACKET.final])).toEqual(BRACKET.semis.map(winner));
  });

  it("le match de la scène est bien celui du bracket", () => {
    const quart = BRACKET.quarters.find((b) => b.top.name === MATCH.teamA.name);
    expect(quart?.top.score).toBe(MATCH.teamA.score);
    expect(quart?.bottom.score).toBe(MATCH.teamB.score);
    expect(MATCH.teamA.name).toBe(TEAM.name);
  });
});

describe("FAQ de la landing", () => {
  it("place le libellé d'un lien dans le texte de sa réponse", () => {
    // Le rendu découpe la réponse autour du libellé : absent, le lien sauterait.
    for (const f of FAQ) if (f.link) expect(f.answer).toContain(f.link.label);
  });
});
