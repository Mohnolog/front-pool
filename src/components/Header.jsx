import { NavLink, Link, useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";

const Header = ({ setUser, token, userType, setUserData }) => {
  const navigate = useNavigate();
  return (
    <header>
      {userType === "User" ? (
        <Link to="/limited" className={token ? "active" : "hidden"}>
          <img src={logo} alt="Accueil BagPool" />
        </Link>
      ) : (
        <Link to="/" className={token ? "active" : "hidden"}>
          <img src={logo} alt="Accueil BagPool" />
        </Link>
      )}

      {token ? (
        <nav className="nav">
          <button
            onClick={() => {
              setUser(null);
              setUserData("");
              navigate("/");
            }}
            className="button"
          >
            Déconnexion
          </button>
          <NavLink to={"/excess/create"} className="button">
            Nouveau calcul
          </NavLink>
          <NavLink to={"/limited"} className="button">
            Mes tickets
          </NavLink>
          <NavLink to={"/help"} className="button">
            À propos
          </NavLink>
          {userType === "Admin" && (
            <Link to="/users" className={token ? "button" : "hidden"}>
              Utilisateurs
            </Link>
          )}
        </nav>
      ) : (
        <nav className="nav">
          <NavLink to={"/signup"} className="button">
            Inscription
          </NavLink>
          <NavLink to={"/login"} className="button">
            Connexion
          </NavLink>
          <NavLink to={"/help"} className="button">
            À propos
          </NavLink>
        </nav>
      )}
    </header>
  );
};

export default Header;
