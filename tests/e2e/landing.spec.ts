import { test, expect } from "@playwright/test";

const ACTION = "Créer ma fiche avec Discord";

test("l'accueil porte sa promesse et la même action en haut, au milieu et en bas", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Tes matchs méritent mieux qu'un screenshot."
  );
  await expect(page.getByRole("button", { name: ACTION })).toHaveCount(3);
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

// Le premier visuel était une photo floue : le scoreboard, lui, restait sous la
// ligne de flottaison.
for (const { width, height } of [
  { width: 390, height: 844 },
  { width: 859, height: 900 },
  { width: 1280, height: 720 },
  { width: 1440, height: 900 },
]) {
  test(`le scoreboard se voit à l'arrivée en ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByText("Exemple réel")).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("columnheader", { name: "ACS" })).toBeInViewport();
  });
}

// La fiche se parcourait en deux écrans : on perdait les chiffres en regardant
// les cartes. Barre de navigation comprise, elle tient dans un seul.
test("la fiche tient dans un écran de 1440 × 900", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const fiche = page.getByRole("region", { name: "La ligne devient une fiche." });
  const hauteur = await fiche.evaluate((s) => {
    const titre = s.querySelector("h2")!.getBoundingClientRect();
    return s.getBoundingClientRect().bottom - titre.top;
  });
  expect(hauteur).toBeLessThanOrEqual(900 - 48);
});

// La page ne menait qu'à un tournoi : un curieux qui ne veut pas s'inscrire
// était bloqué, surtout sur téléphone où le menu est dans le tiroir.
test("chaque section ouvre sur le site", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  for (const href of ["/matchs", "/joueurs", "/equipes", "/tournois", "/premier", "/lft"]) {
    await expect(main.locator(`a[href="${href}"]`)).toHaveCount(1);
  }
  for (const debut of ["/matchs/hl-tauri", "/joueurs/pastek", "/equipes/hl-tauri"]) {
    await expect(main.locator(`a[href^="${debut}"]`)).toHaveCount(1);
  }
});

test("un mot seul ne finit pas le titre en 360 px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/");
  const hauteur = await page
    .getByRole("heading", { level: 1 })
    .evaluate((h) => Math.round(h.clientHeight / parseFloat(getComputedStyle(h).lineHeight)));
  expect(hauteur).toBe(3);
});

test("toutes les questions sont fermées à l'arrivée, et s'ouvrent", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("details[open]")).toHaveCount(0);
  const reponse = page.getByText("Tu peux le masquer dans tes paramètres.");
  await expect(reponse).toBeHidden();
  await page.getByText("Mon Discord est-il visible").click();
  await expect(reponse).toBeVisible();
});

test("le bouton passe en attente pendant la connexion", async ({ page }) => {
  await page.goto("/");
  // L'action ne répond pas : c'est l'état intermédiaire qu'on regarde.
  await page.route("**/", (route) =>
    route.request().method() === "POST" ? undefined : route.continue()
  );
  await page.getByRole("button", { name: ACTION }).first().click();
  await expect(page.getByRole("button", { name: "Connexion à Discord…" })).toBeDisabled();
});

test("un seul bouton plein en haut de l'accueil", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  const fond = await page
    .getByRole("button", { name: "Connexion Discord" })
    .evaluate((b) => getComputedStyle(b).backgroundColor);
  expect(fond).toBe("rgba(0, 0, 0, 0)");
});
