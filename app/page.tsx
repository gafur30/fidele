import { Fraunces, DM_Sans } from "next/font/google";

const titre = Fraunces({ subsets: ["latin"], display: "swap" });
const texte = DM_Sans({ subsets: ["latin"], display: "swap" });

const LIEN_PAIEMENT = "https://buy.stripe.com/test_28E8wO9pnfo4fvxd7l1RC00";

export default function Home() {
  return (
    <main className={texte.className}>
      <style>{`
        body { margin: 0; background: #FAF6EE; color: #1F3D2B; }
        main { max-width: 34rem; margin: 0 auto; padding: 2rem 1.25rem 7rem; }
        h1, h2, .gros { font-family: ${titre.style.fontFamily}, Georgia, serif; }
        h1 { font-size: 2.4rem; line-height: 1.1; margin: 0 0 1rem; }
        .sous { font-size: 1.15rem; line-height: 1.5; margin: 0 0 2rem; }
        .douleur { background: #1F3D2B; color: #FAF6EE; border-radius: 1rem; padding: 1.5rem; margin-bottom: 2rem; }
        .gros { font-size: 3rem; line-height: 1; margin: 0 0 .5rem; color: #FFB48F; }
        .douleur p { margin: 0; line-height: 1.5; }
        h2 { font-size: 1.5rem; margin: 0 0 1rem; }
        ul { list-style: none; padding: 0; margin: 0 0 2rem; }
        li { padding: 1rem 0; border-top: 1px solid #1F3D2B33; line-height: 1.5; }
        li strong { display: block; font-size: 1.1rem; }
        .prix { font-size: 1.1rem; margin-bottom: 1rem; }
        .barre { position: fixed; left: 0; right: 0; bottom: 0; padding: .75rem 1.25rem calc(.75rem + env(safe-area-inset-bottom)); background: #FAF6EE; border-top: 1px solid #1F3D2B22; }
        .bouton { display: block; max-width: 34rem; margin: 0 auto; text-align: center; background: #D9541E; color: #fff; font-weight: 700; font-size: 1.15rem; padding: 1rem; border-radius: .75rem; text-decoration: none; }
      `}</style>

      <h1>Vos clients ne vous quittent pas. Ils vous oublient.</h1>
      <p className="sous">
        Fidèle relance chaque client au bon moment, avec une offre de retour à
        usage unique. Vous n’avez rien à faire.
      </p>

      <section className="douleur">
        <div className="gros">600 €</div>
        <p>
          perdus chaque mois, par exemple, si 20 clients à 30 € la séance ne
          reviennent pas, simplement parce que personne ne les a relancés.
        </p>
      </section>

      <h2>Comment ça marche</h2>
      <ul>
        <li>
          <strong>On garde leur contact</strong>
          Le numéro ou l’email est recueilli au moment du paiement.
        </li>
        <li>
          <strong>On les relance à votre place</strong>
          Un rappel part tout seul, au moment où le client doit revenir.
        </li>
        <li>
          <strong>Vous voyez ce que ça rapporte</strong>
          Un compteur affiche les clients revenus et le chiffre généré.
        </li>
      </ul>

      <p className="prix">25 € par mois. Sans engagement.</p>

      <div className="barre">
        <a className="bouton" href={LIEN_PAIEMENT}>Faire revenir mes clients</a>
      </div>
    </main>
  );
}
