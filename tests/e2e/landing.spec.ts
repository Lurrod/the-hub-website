import { test, expect } from "@playwright/test";

const ACTION = "Créer ma fiche avec Discord";

test("l'accueil porte sa promesse et la même action en haut et en bas", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Tes matchs méritent mieux qu'un screenshot."
  );
  await expect(page.getByRole("button", { name: ACTION })).toHaveCount(2);
});

// L'ancienne carte du hero passait au-dessus du texte sous 1024 px : le bouton
// finissait sous la ligne de flottaison sur téléphone comme sur tablette.
// 664 px, c'est la hauteur restante d'un téléphone quand le navigateur affiche
// ses barres.
for (const { width, height } of [
  { width: 360, height: 640 },
  { width: 390, height: 664 },
  { width: 768, height: 1024 },
  { width: 1280, height: 720 },
]) {
  test(`l'action est dans le premier écran et rien ne déborde en ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const bouton = page.getByRole("button", { name: ACTION }).first();
    await expect(bouton).toBeInViewport({ ratio: 1 });
    const debord = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(debord).toBe(0);
  });
}

test("la foire aux questions s'ouvre", async ({ page }) => {
  await page.goto("/");
  const reponse = page.getByText("Tu peux le masquer dans tes paramètres.");
  await expect(reponse).toBeHidden();
  await page.getByText("Mon Discord est-il visible ?").click();
  await expect(reponse).toBeVisible();
});
