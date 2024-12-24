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
      if (userType === "Admin" && secretKey !== "Moadano761614") {
        e.preventDefault();
        alert("Invalid Admin");
      } else {
        e.preventDefault();
        const formData = new FormData();
        // formData.append("avatar", file);
        formData.append("email", email);
        formData.append("username", username);
        formData.append("password", password);
        formData.append("confirm", confirm);
        formData.append("userType", userType);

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
          alert("une erreur est survenue, veuillez réessayer.");
        }
      }
    } catch (error) {
      setErrorMessage(error?.response?.data?.message || error.message);
      console.log(error.response.data.message);
    }
  };

  return (
    <div
      className="signup-container"
      onClick={() => {
        navigate("/");
      }}
    >
      <h2>S'inscrire</h2>
      <form
        onSubmit={handleSubmit}
        className="signup-form"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h2>Register As</h2>
        <input
          type="radio"
          name="usertype"
          value="User"
          onChange={(e) => setUserType(e.target.value)}
        />
        <h2>User</h2>
        <input
          type="radio"
          name="usertype"
          value="Admin"
          onChange={(e) => setUserType(e.target.value)}
        />
        <h2>Admin</h2>
        {userType === "Admin" ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <label>
              <h2>Secret Key</h2>
            </label>
            <input
              type="password"
              placeholder="Secret Key"
              onChange={(e) => {
                setSecretKey(e.target.value);
              }}
            />
          </div>
        ) : null}
        <br />
        <button className="cross" onClick={() => navigate("/")}>
          X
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
        <br />
        <label htmlFor="name">Your name :</label>
        <input
          id="name"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          type="text"
          placeholder="username"
          required
        />
        <label htmlFor="email">Your email :</label>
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
          <p style={{ color: "red" }}>{JSON.stringify.errorMessage}</p>
        )}
        <label htmlFor="password">Your Password :</label>
        <input
          id="password"
          value={password}
          onChange={(e) => {
            setErrorPassword(false);
            setPassword(e.target.value);
          }}
          className={`${errorPassword && "redBorder"}`}
          type={showPassword ? "text" : "password"}
          placeholder="Password"
        />
        <FontAwesomeIcon
          icon="fa-solid fa-eye"
          onClick={() => {
            setShowPassword(!showPassword);
          }}
        />
        <label htmlFor="confirm">Confirm your password :</label>
        <input
          id="confirm"
          type={showConfirmPassword ? "text" : "password"}
          // autocomplete="new-password"
          placeholder="confirm password"
          onChange={(event) => {
            // setErrorPassword(false);
            setConfirm(event.target.value);
            if (password !== confirm) {
              setErrorPassword(true);
              // setErrorMessage("Vos mots de pass doivent être identiques");
            } else {
              setErrorPassword(false);
            }
          }}
          className={`${errorPassword && "redBorder"}`}
          value={confirm}
        />
        <FontAwesomeIcon
          icon="fa-solid fa-eye"
          onClick={() => {
            setShowConfirmPassword(!showConfirmPassword);
          }}
        />
        <button type="submit">S'inscrire</button>
      </form>
      <Link
        style={{ color: "inherit" }}
        to="/login"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        Tu as déjà un compte ? Connecte-toi !
      </Link>
    </div>
  );
};

export default Signup;
