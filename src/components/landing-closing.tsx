import LandingCta, { type LandingCtaProps } from "@/components/landing-cta";

/** Dernière section : le même geste qu'en haut, sans nouvel argument. */
export default function LandingClosing(props: LandingCtaProps) {
  return (
    <section aria-labelledby="ld-fin" className="ld-sec ld-wrap pb-24 sm:pb-40">
      <h2 id="ld-fin" className="ld-display max-w-[900px]">
        Ton prochain match mérite une fiche.
      </h2>
      <div className="mt-10">
        <LandingCta {...props} />
      </div>
    </section>
  );
}
