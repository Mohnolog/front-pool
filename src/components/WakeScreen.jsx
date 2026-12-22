import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

// Écran affiché tant que l'API ne répond pas (Render met le serveur en veille)
const WakeScreen = ({ failed, onRetry }) => {
  const [isSlow, setIsSlow] = useState(false);

  // On n'explique l'attente que si elle dure : un serveur éveillé répond vite
  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (failed) {
    return (
      <div className="wake" role="alert">
        <img src={logo} alt="" />
        <h1>Le serveur ne répond pas</h1>
        <p>Vérifiez votre connexion ou réessayez dans quelques instants.</p>
        <button type="button" className="btn" onClick={onRetry}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="wake" role="status">
      {isSlow && <img src={logo} alt="" />}
      <div className="spinner" />
      {isSlow ? (
        <>
          <h1>Le serveur démarre…</h1>
          <p>
            Cette démo utilise un hébergement gratuit qui se met en veille. Le
            réveil prend environ une minute, la page s&apos;ouvrira toute seule.
          </p>
        </>
      ) : (
        <p>Chargement…</p>
      )}
    </div>
  );
};

export default WakeScreen;
