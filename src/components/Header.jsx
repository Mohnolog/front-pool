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
            Logout
          </button>
          <NavLink to={"/excess/create"} className="button">
            Create Pool
          </NavLink>
          <NavLink to={"/limited"} className="button">
            User Collections
          </NavLink>
          <NavLink to={"/help"} className="button">
            About this project
          </NavLink>
          {userType === "Admin" && (
            <Link to="/users" className={token ? "button" : "hidden"}>
              Users
            </Link>
          )}
        </nav>
      ) : (
        <nav className="nav">
          <NavLink to={"/signup"} className="button">
            Signup
          </NavLink>
          <NavLink to={"/login"} className="button">
            Login
          </NavLink>
          <NavLink to={"/help"} className="button">
            About this project
          </NavLink>
        </nav>
      )}
    </header>
  );
};

export default Header;
