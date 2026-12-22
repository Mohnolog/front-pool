import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import DemoButton from "../components/DemoButton";

const Login = ({ setUser, setUserData, url }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setIsLoading(true);
      const response = await axios.post(`${url}/user/login`, {
        email: email,
        password: password,
      });

      if (response.data) {
        setUser(response.data.token);
        localStorage.setItem("userType", response.data.userType);
        setUserData(response.data.userType);
        // console.log(response.data.userType);
        // console.log(response.data.token);

        if (response.data.userType === "Admin") {
          navigate("/");
        } else {
          navigate("/limited");
        }
      } else {
        alert("Une erreur est survenue, veuillez réessayer.");
      }
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 400) {
        setErrorMessage("Mauvais email et/ou mot de passe");
      } else {
        setErrorMessage("Serveur indisponible, veuillez réessayer.");
      }
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      onClick={() => {
        navigate("/");
      }}
      className="signup-container"
    >
      <h1>Se connecter</h1>
      <form
        onSubmit={handleSubmit}
        className="signup-form"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <button
          type="button"
          className="cross"
          aria-label="Fermer"
          onClick={() => navigate("/")}
        >
          ✕
        </button>
        <input
          type="email"
          onChange={(e) => {
            setEmail(e.target.value);
            setErrorMessage("");
          }}
          placeholder="Email"
          aria-label="Email"
          autoComplete="email"
          required
        />
        <input
          onChange={(event) => {
            setPassword(event.target.value);
          }}
          placeholder="Mot de passe"
          aria-label="Mot de passe"
          autoComplete="current-password"
          required
          type="password"
        />
        {errorMessage && (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        )}
        {isLoading ? (
          <main>
            <p>Chargement…</p>
          </main>
        ) : (
          <button disabled={isLoading ? true : false} type="submit">
            Se connecter
          </button>
        )}
      </form>
      <Link
        to="/signup"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        Pas encore de compte ? Inscrivez-vous !
      </Link>
      <DemoButton
        url={url}
        setUser={setUser}
        setUserData={setUserData}
        className="btn secondary"
      />
    </div>
  );
};
export default Login;
