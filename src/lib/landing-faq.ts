import { DISCORD_URL } from "@/lib/site";

/**
 * Questions de l'accueil. En données et non dans le composant : le même texte
 * est affiché et publié en JSON-LD, deux copies finiraient par se contredire.
 *
 * L'espace avant « ? » est insécable : seul en fin de ligne à 360 px, le signe
 * tombait sur sa propre ligne.
 */
export type LandingQuestion = {
  question: string;
  answer: string;
  /** Lien posé sur une partie de la réponse, repérée par son libellé exact. */
  link?: { label: string; href: string };
};

export const FAQ: readonly LandingQuestion[] = [
  {
    question: "C'est payant ?",
    answer: "Non. Créer une fiche, une équipe ou une annonce est gratuit.",
  },
  {
    question: "Faut-il un compte pour regarder ?",
    answer: "Non. Les fiches, les équipes, les matchs et les tournois sont publics.",
  },
  {
    question: "D'où viennent mes stats ?",
    answer:
      "Des matchs importés sur le Hub. Si aucun des tiens n'y est encore, ta fiche s'affiche sans stats.",
  },
  {
    question: "Mon Discord est-il visible ?",
    answer:
      "Oui par défaut, pour qu'une équipe puisse te joindre. Tu peux le masquer dans tes paramètres.",
  },
  {
    question: "Puis-je faire retirer ma fiche ?",
    answer: "Oui. Écris-nous sur Discord pour la faire retirer ou anonymiser.",
    link: { label: "Écris-nous sur Discord", href: DISCORD_URL },
  },
];
