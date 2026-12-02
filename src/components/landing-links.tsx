import Link from "next/link";

type LandingLinksProps = {
  links: readonly { label: string; href: string }[];
};

/**
 * Sorties d'une section vers le site. Un texte souligné, pas un bouton : elles
 * servent celui qui veut regarder sans concurrencer l'action de la page.
 */
export default function LandingLinks({ links }: LandingLinksProps) {
  return (
    <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="ld-link">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
