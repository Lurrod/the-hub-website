/**
 * Géométrie des deux tracés de la landing (courbe de rating, forme d'équipe).
 *
 * À part des composants pour être testable : un SVG étiré
 * (`preserveAspectRatio="none"`) ne pardonne pas un point hors cadre, et rien
 * à l'écran ne le signale.
 */

export type Point = { x: number; y: number };

export type CurveBox = {
  width: number;
  height: number;
  /** Marge haute et basse : sans elle, le trait est rogné aux extrêmes. */
  padding: number;
  min: number;
  max: number;
};

const round = (n: number): number => Math.round(n * 10) / 10;

/** Ordonnée d'une valeur dans la boîte, bornée à l'échelle. */
export function curveY(value: number, box: CurveBox): number {
  const span = box.max - box.min || 1;
  const ratio = Math.min(1, Math.max(0, (value - box.min) / span));
  return round(box.height - box.padding - ratio * (box.height - 2 * box.padding));
}

/**
 * Un point par valeur, au centre de sa colonne : les libellés sont posés sous
 * la courbe dans une grille de même nombre de colonnes, ils tombent donc
 * d'aplomb à toutes les largeurs.
 */
export function curvePoints(values: readonly number[], box: CurveBox): Point[] {
  const column = box.width / values.length;
  return values.map((v, i) => ({ x: round(column * (i + 0.5)), y: curveY(v, box) }));
}

export type FormBar = { x: number; y: number; width: number; height: number; win: boolean };

/** Barres d'écart de rounds, de part et d'autre de la ligne médiane. */
export function formBars(
  diffs: readonly number[],
  box: { width: number; height: number; gap: number }
): FormBar[] {
  const column = box.width / diffs.length;
  const middle = box.height / 2;
  const peak = Math.max(1, ...diffs.map(Math.abs));
  return diffs.map((d, i) => {
    const height = round((Math.abs(d) / peak) * middle);
    const win = d > 0;
    return {
      x: round(column * i + box.gap / 2),
      y: win ? round(middle - height) : middle,
      width: round(column - box.gap),
      height,
      win,
    };
  });
}

export function formRecord(diffs: readonly number[]): { wins: number; losses: number } {
  const wins = diffs.filter((d) => d > 0).length;
  return { wins, losses: diffs.length - wins };
}
