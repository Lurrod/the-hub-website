import Link from "next/link";
import LandingSubmit from "@/components/landing-submit";

export type LandingCtaProps = {
  isLoggedIn: boolean;
  primaryHref: string;
  signInAction: () => Promise<void>;
};

/**
 * L'action de la page, identique en haut et en bas : une seule promesse, un
 * seul bouton. Connecté, il n'y a plus rien à créer — on mène à la fiche.
 */
export default function LandingCta({ isLoggedIn, primaryHref, signInAction }: LandingCtaProps) {
  if (isLoggedIn) {
    return (
      <Link href={primaryHref} className="ld-cta">
        Voir ma fiche
      </Link>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <form action={signInAction} className="w-full sm:w-auto">
        <LandingSubmit />
      </form>
      <span className="text-[var(--text-muted)]">Gratuit, sans mot de passe.</span>
    </div>
  );
}
