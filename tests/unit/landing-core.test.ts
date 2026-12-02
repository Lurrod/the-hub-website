import { describe, expect, it } from "vitest";
import { curvePoints, formBars, formRecord } from "@/lib/landing-core";
import { FAQ } from "@/lib/landing-faq";
import { BRACKET, MATCH, PLAYER, TEAM, type Bout } from "@/lib/landing-example";

const BOX = { width: 1200, height: 220, padding: 20, min: 0.6, max: 2.4 };

describe("curvePoints", () => {
  it("centre chaque valeur dans sa colonne", () => {
    const xs = curvePoints([1, 1, 1, 1, 1], BOX).map((p) => p.x);
    expect(xs).toEqual([120, 360, 600, 840, 1080]);
  });

  it("place le minimum en bas et le maximum en haut de la boîte", () => {
    const [bas, haut] = curvePoints([0.6, 2.4], BOX);
    expect(bas.y).toBe(200);
    expect(haut.y).toBe(20);
  });

  it("borne les valeurs hors échelle au lieu de sortir du cadre", () => {
    const [sous, sur] = curvePoints([0.1, 9], BOX);
    expect(sous.y).toBe(200);
    expect(sur.y).toBe(20);
  });

  it("rend une liste vide sans valeur", () => {
    expect(curvePoints([], BOX)).toEqual([]);
  });

  it("ne divise pas par zéro quand l'échelle est plate", () => {
    const [p] = curvePoints([1], { ...BOX, min: 1, max: 1 });
    expect(Number.isFinite(p.y)).toBe(true);
  });
});

describe("formBars", () => {
  const box = { width: 120, height: 100, gap: 4 };

  it("monte les victoires et descend les défaites depuis la ligne médiane", () => {
    const [victoire, defaite] = formBars([10, -10], box);
    expect(victoire).toMatchObject({ win: true, y: 0, height: 50 });
    expect(defaite).toMatchObject({ win: false, y: 50, height: 50 });
  });

  it("met la plus grande amplitude à la pleine hauteur et les autres en proportion", () => {
    expect(formBars([5, -10], box)[0].height).toBe(25);
  });

  it("répartit les barres sur toute la largeur", () => {
    const bars = formBars([1, 1, 1], box);
    expect(bars.map((b) => b.x)).toEqual([2, 42, 82]);
    expect(bars[0].width).toBe(36);
  });

  it("supporte une liste vide et des écarts nuls", () => {
    expect(formBars([], box)).toEqual([]);
    expect(formBars([0], box)[0].height).toBe(0);
  });
});

describe("formRecord", () => {
  it("compte victoires et défaites", () => {
    expect(formRecord([3, -2, 5])).toEqual({ wins: 2, losses: 1 });
  });
});

/**
 * Les exemples de la landing sont recopiés à la main depuis les fiches
 * publiques : une faute de frappe s'y verrait d'autant plus que chaque chiffre
 * est vérifiable en un clic. On contrôle ce qui se recoupe.
 */
describe("exemple figé de la landing", () => {
  it("le joueur mis en avant figure sur le scoreboard", () => {
    expect(MATCH.lines.filter((l) => l.pseudo === PLAYER.pseudo)).toHaveLength(1);
  });

  it("le rating moyen est celui des cartes de la courbe", () => {
    const avg = PLAYER.maps.reduce((s, m) => s + m.rating, 0) / PLAYER.maps.length;
    expect(avg.toFixed(2)).toBe(PLAYER.rating.toFixed(2));
  });

  it("la meilleure carte citée est bien la plus haute de la courbe", () => {
    expect(PLAYER.bestRating).toBe(Math.max(...PLAYER.maps.map((m) => m.rating)));
  });

  it("le K/D se déduit des frags et des morts", () => {
    expect((PLAYER.kills / PLAYER.deaths).toFixed(2)).toBe("1.41");
  });

  it("les parts d'agents totalisent 100 %", () => {
    expect(PLAYER.agents.reduce((s, a) => s + a.pct, 0)).toBe(100);
  });

  it("le bilan par carte porte sur les cartes jouées", () => {
    const played = PLAYER.records.reduce((s, r) => s + r.played, 0);
    expect(played).toBe(PLAYER.maps.length);
  });

  it("la forme de l'équipe totalise douze rencontres", () => {
    expect(formRecord(TEAM.form)).toEqual({ wins: 7, losses: 5 });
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
  });
});

describe("FAQ de la landing", () => {
  it("place le libellé d'un lien dans le texte de sa réponse", () => {
    // Le rendu découpe la réponse autour du libellé : absent, le lien sauterait.
    for (const f of FAQ) if (f.link) expect(f.answer).toContain(f.link.label);
  });
});
