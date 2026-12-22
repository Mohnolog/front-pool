import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const DemoButton = ({ url, setUser, setUserData, className = "btn" }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const startDemo = async (event) => {
    event.stopPropagation();
    setIsLoading(true);
    setErrorMessage("");
    try {
      const { data } = await axios.post(`${url}/user/demo`);
      setUser(data.token);
      setUserData(data.userType);
      navigate("/limited");
    } catch (error) {
      console.log(error.message);
      setErrorMessage("La démo est indisponible, veuillez réessayer.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={startDemo}
        disabled={isLoading}
      >
        {isLoading ? "Ouverture…" : "Essayer la démo"}
      </button>
      {errorMessage && (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      )}
    </>
  );
};

export default DemoButton;
