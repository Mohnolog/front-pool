import { NavLink, Link, useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";

const Header = ({ setUser, token, userType, setUserData }) => {
  const navigate = useNavigate();
  return (
    <header>
      {userType === "User" ? (
        <Link to="/limited" className={token ? "active" : "hidden"}>
          <img src={logo} alt="logo" />
        </Link>
      ) : (
        <Link to="/" className={token ? "active" : "hidden"}>
          <img src={logo} alt="logo" />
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
            Se déconnecter
          </button>
          <NavLink to={"/excess/create"} className="button">
            Effectuer un cumul bagages
          </NavLink>
          <NavLink to={"/limited"} className="button">
            User Collections
          </NavLink>
          {userType === "Admin" && (
            <Link to="/users" className={token ? "button" : "hidden"}>
              User Delete
            </Link>
          )}
        </nav>
      ) : (
        <nav className="nav">
          <NavLink to={"/signup"} className="button">
            S'inscrire
          </NavLink>
          <NavLink to={"/login"} className="button">
            Se connecter
          </NavLink>
        </nav>
      )}
    </header>
  );
};

export default Header;
