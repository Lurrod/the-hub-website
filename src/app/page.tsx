import type { Metadata } from "next";
import { auth, signIn } from "@/lib/auth";
import { getPlayerByUserId } from "@/lib/data/players";
import LandingHero from "@/components/landing-hero";
import LandingScene from "@/components/landing-scene";
import LandingPlayer from "@/components/landing-player";
import LandingSteps from "@/components/landing-steps";
import LandingTeam from "@/components/landing-team";
import LandingBracket from "@/components/landing-bracket";
import LandingAds from "@/components/landing-ads";
import LandingFaq from "@/components/landing-faq";
import LandingClosing from "@/components/landing-closing";
import LandingFeed from "@/components/landing-feed";
import "@/components/landing.css";
import { pageMetadata } from "@/lib/metadata";
import JsonLdScript from "@/components/json-ld";
import { faqJsonLd, siteJsonLd } from "@/lib/structured-data";
import { FAQ } from "@/lib/landing-faq";

// Titre absolu : « The Hub » seul ne posait aucun mot-clé sur la requête la
// plus disputée, et le gabarit « %s · The Hub » doublerait la marque.
// « VRC » y figure car c'est sous « the hub vrc » qu'on nous cherche — et sans
// cette chaîne quelque part, Google n'associe le sigle qu'à VRChat.
export const metadata: Metadata = {
  ...pageMetadata({
    path: "/",
    description:
      "Ta fiche, ton équipe et tes tournois Valorant sur une page que tu peux montrer. " +
      "Gratuit, pour le Tier 3 francophone.",
    shareTitle: "The Hub VRC — Valorant Tier 3 francophone",
  }),
  title: { absolute: "The Hub VRC — Fiches, équipes et tournois Valorant Tier 3" },
};

/**
 * Temporaire : l'accueil se limite au hero tant qu'aucune équipe n'est inscrite
 * et qu'aucun tournoi n'est lancé - les sections tournois / résultats / joueurs
 * seraient vides ou trompeuses. Repasser à `true` pour les réafficher.
 */
const SHOW_FEED: boolean = false;

export default async function HomePage() {
  const session = await auth();
  const isLoggedIn = !!session?.user;
  const player = session?.user ? await getPlayerByUserId(session.user.id) : null;
  const profileHref = player ? `/joueurs/${player.id}` : "/profil";

  async function signInDiscord() {
    "use server";
    await signIn("discord");
  }

  const cta = { isLoggedIn, primaryHref: profileHref, signInAction: signInDiscord };

  return (
    <main>
      <JsonLdScript data={siteJsonLd()} />
      <JsonLdScript data={faqJsonLd(FAQ)} />
      <div className="ld">
        <LandingHero {...cta} />
        <LandingScene />
        <LandingPlayer />
        <LandingSteps {...cta} />
        <LandingTeam />
        <LandingBracket />
        <LandingAds />
        <LandingFaq />
        <LandingClosing {...cta} />
      </div>
      {SHOW_FEED && <LandingFeed isLoggedIn={isLoggedIn} />}
    </main>
  );
}
