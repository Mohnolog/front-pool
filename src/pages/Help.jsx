const Help = () => {
  return (
    <div className="wrapper help">
      <h1>À propos de BagPool</h1>
      <p>
        BagPool calcule en quelques secondes l&apos;excédent de poids et le
        montant à facturer quand un passager voyage avec plusieurs bagages en
        soute.
      </p>

      <section>
        <h2>Le besoin</h2>
        <p>
          Je suis agent d&apos;escale à Paris-CDG et développeur full stack. Au
          comptoir, le calcul d&apos;un excédent sur plusieurs bagages se fait
          souvent à la main : poids de chaque bagage, franchise selon la cabine,
          tolérance, tranches de prix. C&apos;est lent quand la file
          d&apos;attente s&apos;allonge, et source d&apos;erreurs.
        </p>
      </section>

      <section>
        <h2>La solution</h2>
        <p>
          L&apos;agent saisit seulement les poids, l&apos;application fait le
          reste. J&apos;ai présenté BagPool au service Vente d&apos;une grande
          compagnie aérienne française en mars 2025.
        </p>
      </section>

      <section>
        <h2>Comment l&apos;utiliser</h2>
        <ol>
          <li>Ouvrez « Nouveau calcul ».</li>
          <li>
            Saisissez le poids de chaque bagage : colonne YBag pour une
            franchise de 23 kg, colonne JBag pour une franchise de 32 kg.
          </li>
          <li>
            Cliquez sur « Calculer » : l&apos;excédent et le prix
            s&apos;affichent, et le calcul est enregistré dans « Mes tickets ».
          </li>
        </ol>
        <ul>
          <li>Un bagage ne peut pas dépasser 32 kg.</li>
          <li>Tolérance de 1 kg : un YBag de 24 kg est compté 23 kg.</li>
          <li>
            Un seul YBag est gratuit : BagPool s&apos;adresse aux passagers dont
            la franchise couvre au moins deux bagages, soit 46 kg.
          </li>
          <li>
            Le poids non utilisé d&apos;un JBag réduit l&apos;excédent des
            YBags.
          </li>
        </ul>
        <p>Pour corriger un poids, ouvrez le ticket et modifiez-le.</p>
      </section>

      <section>
        <h2>La technique</h2>
        <p>
          Interface en React, API Node.js et Express, base de données MongoDB.
          Les droits des deux rôles, utilisateur et administrateur, sont
          vérifiés par le serveur.
        </p>
        <p>
          Code source :{" "}
          <a href="https://github.com/Mohnolog/front-pool">front-end</a> et{" "}
          <a href="https://github.com/Mohnolog/pool-back">back-end</a>. Me
          contacter :{" "}
          <a href="https://www.linkedin.com/in/mohamed-z-10336a174/">
            LinkedIn
          </a>
          .
        </p>
      </section>

      <p className="note">
        Cette version est une démonstration, pas un outil officiel d&apos;une
        grande compagnie aérienne française. Les montants affichés sont donnés
        à titre d&apos;exemple.
      </p>
    </div>
  );
};

export default Help;
