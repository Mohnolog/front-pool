import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import axios from "axios";

const Signup = ({ setUser, setUserData, url }) => {
  const [secretKey, setSecretKey] = useState("");
  const [userType, setUserType] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [errorPassword, setErrorPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // const [file, setFile] = useState({});
  // const [preview, setPreview] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData();
      // formData.append("avatar", file);
      formData.append("email", email);
      formData.append("username", username);
      formData.append("password", password);
      formData.append("confirm", confirm);
      formData.append("userType", userType);
      // La clé est vérifiée par le serveur
      if (userType === "Admin") {
        formData.append("secretKey", secretKey);
      }

      const response = await axios.post(`${url}/user/signup`, formData, {
        headers: {
          // send formData with axios make this headers EXPLICIT !
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data) {
        setUser(response.data.token);
        localStorage.setItem("userType", response.data.userType);
        setUserData(response.data.userType);
        // console.log(response.data.userType);

        if (response.data.userType === "Admin") {
          navigate("/");
        } else {
          navigate("/limited");
        }
      } else {
        alert("Une erreur est survenue, veuillez réessayer.");
      }
    } catch (error) {
      setErrorMessage(error?.response?.data?.message || error.message);
      console.log(error.message);
    }
  };

  return (
    <div
      className="signup-container"
      onClick={() => {
        navigate("/");
      }}
    >
      <h1>S&apos;inscrire</h1>
      <form
        onSubmit={handleSubmit}
        className="signup-form"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="role-choice">
          <span>Type de compte</span>
          <label>
            <input
              type="radio"
              name="usertype"
              value="User"
              onChange={(e) => setUserType(e.target.value)}
              required
            />
            Utilisateur
          </label>
          <label>
            <input
              type="radio"
              name="usertype"
              value="Admin"
              onChange={(e) => setUserType(e.target.value)}
            />
            Admin
          </label>
        </div>
        {userType === "Admin" ? (
          <div>
            <label htmlFor="secretKey">Clé administrateur</label>
            <input
              id="secretKey"
              type="password"
              placeholder="Clé administrateur"
              onChange={(e) => {
                setSecretKey(e.target.value);
              }}
            />
          </div>
        ) : null}
        <button
          type="button"
          className="cross"
          aria-label="Fermer"
          onClick={() => navigate("/")}
        >
          ✕
        </button>
        {/* {preview ? (
          <div className="dashed-preview-image">
            <img src={preview} alt="pré-visualisation" />
            <div
              className="remove-img-button"
              onClick={() => {
                setPreview("");
              }}
            >
              X
            </div>
          </div>
        ) : (
          <div className="dashed-preview-without">
            <div className="input-design-default">
              <label htmlFor="file" className="label-file">
                <span className="input-sign">+</span>
                <span>Ajoute une photo</span>
              </label>
              <input
                id="file"
                type="file"
                className="input-file"
                onChange={(event) => {
                  setFile(event.target.files[0]);
                  setPreview(URL.createObjectURL(event.target.files[0]));
                }}
              />
            </div>
          </div>
        )} */}
        <label htmlFor="name">Nom</label>
        <input
          id="name"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          type="text"
          placeholder="Nom"
          required
        />
        <label htmlFor="email">Email</label>
        <input
          id="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            // setErrorMessage(AxiosError?.response?.data?.message || "");
          }}
          type="email"
          placeholder="Email"
          required
        />
        {errorMessage && (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        )}
        <label htmlFor="password">Mot de passe</label>
        <div className="password-field">
          <input
            id="password"
            value={password}
            onChange={(e) => {
              setErrorPassword(false);
              setPassword(e.target.value);
            }}
            className={errorPassword ? "redBorder" : ""}
            type={showPassword ? "text" : "password"}
            placeholder="8 caractères minimum"
          />
          <button
            type="button"
            className="show-password"
            aria-label="Afficher ou masquer le mot de passe"
            onClick={() => {
              setShowPassword(!showPassword);
            }}
          >
            <FontAwesomeIcon icon="fa-solid fa-eye" />
          </button>
        </div>
        <label htmlFor="confirm">Confirmer le mot de passe</label>
        <div className="password-field">
          <input
            id="confirm"
            type={showConfirmPassword ? "text" : "password"}
            // autocomplete="new-password"
            placeholder="Confirmer le mot de passe"
            onChange={(event) => {
              // setErrorPassword(false);
              setConfirm(event.target.value);
              if (password !== event.target.value) {
                setErrorPassword(true);
                // setErrorMessage("Vos mots de pass doivent être identiques");
              } else {
                setErrorPassword(false);
              }
            }}
            className={errorPassword ? "redBorder" : ""}
            value={confirm}
          />
          <button
            type="button"
            className="show-password"
            aria-label="Afficher ou masquer le mot de passe"
            onClick={() => {
              setShowConfirmPassword(!showConfirmPassword);
            }}
          >
            <FontAwesomeIcon icon="fa-solid fa-eye" />
          </button>
        </div>
        <button type="submit">S'inscrire</button>
      </form>
      <Link
        to="/login"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        Déjà un compte ? Connectez-vous !
      </Link>
    </div>
  );
};

export default Signup;
