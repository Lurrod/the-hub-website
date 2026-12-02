"use client";

import { useFormStatus } from "react-dom";

/**
 * Bouton de l'action principale. La redirection vers Discord prend le temps
 * d'un aller-retour serveur : sans état d'attente, rien ne disait que le clic
 * avait porté, et on recliquait.
 */
export default function LandingSubmit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="ld-cta">
      {pending ? "Connexion à Discord…" : "Créer ma fiche avec Discord"}
    </button>
  );
}
