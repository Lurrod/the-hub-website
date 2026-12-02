/** Logo d'équipe ou de tournoi de la landing, figé dans `public/landing/`. */
export default function LandingLogo({ src, size }: { src: string; size: number }) {
  return (
    // Décoratif : le nom de l'équipe est toujours écrit à côté.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className="shrink-0 rounded-[var(--r-sm)] object-cover"
      style={{ width: size, height: size }}
    />
  );
}
