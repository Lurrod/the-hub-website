/**
 * URL publique du site, source unique pour les métadonnées, le sitemap et le
 * robots.txt. `NEXT_PUBLIC_BASE_URL` permet de la surcharger en préproduction ;
 * le repli vaut le domaine de production.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://the-hub-vrc.fr";

/** Nom affiché dans les métadonnées et les données structurées. */
export const SITE_NAME = "The Hub";

/**
 * Variante de marque sous laquelle on se cherche (« the hub vrc »). Sans elle,
 * la chaîne n'existait nulle part sur le site — et pour Google, « VRC » seul
 * renvoie à VRChat. Sert d'alternateName au JSON-LD et de mention visible.
 */
export const SITE_ALT_NAME = "The Hub VRC";

/** Comptes officiels : pied de page, contact et `sameAs` des données structurées. */
export const DISCORD_URL = "https://discord.com/invite/XN5aXeMMB8";
export const X_URL = "https://x.com/vrcmatchmaking";

/**
 * Sections réservées : jamais indexées, jamais listées dans le sitemap.
 * Les pages de gestion vivent sous /equipes/<id>/gestion et
 * /tournois/<id>/gestion, d'où le motif suffixé traité à part.
 */
export const PRIVATE_PATHS = ["/admin", "/profil", "/onboarding", "/rejoindre", "/api"] as const;
