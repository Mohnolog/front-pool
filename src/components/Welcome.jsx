import { Link } from "react-router-dom";
import DemoButton from "./DemoButton";
import logo from "../assets/logo.png";

const Welcome = ({ url, setUser, setUserData }) => {
  return (
    <div className="homeContainer">
      <img src={logo} alt="" />
      <h1>L&apos;excédent bagages, calculé en quelques secondes</h1>
      <p>
        Saisissez le poids de chaque bagage : BagPool calcule l&apos;excédent et
        le montant à facturer. Un outil né sur le terrain, à l&apos;escale de
        Paris-CDG.
      </p>
      <div className="homeActions">
        <DemoButton url={url} setUser={setUser} setUserData={setUserData} />
        <Link className="btn secondary" to="/signup">
          Créer un compte
        </Link>
        <Link className="btn secondary" to="/login">
          Se connecter
        </Link>
      </div>
    </div>
  );
};

export default Welcome;
