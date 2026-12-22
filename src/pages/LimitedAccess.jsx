import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";
import Welcome from "../components/Welcome";

const LimitedAccess = ({ token, url, setUser, setUserData }) => {
  function refreshPage() {
    window.location.reload(false);
  }
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(token ? true : false);

  useEffect(() => {
    const fetchData = async () => {
      // setIsLoading(true);
      try {
        const response = await axios.get(`${url}/collections`, {
          headers: {
            Authorization: "Bearer " + token,
            //send formData with axios make this headers EXPLICIT !
            "Content-Type": "application/json",
          },
        });

        if (response.data.collection) {
          setData(response.data.collection);
          setCurrentUserId(response.data.currentUserId);
        } else {
          alert("Une erreur est survenue, veuillez réessayer.");
          navigate("/");
        }
      } catch (error) {
        if (error.response?.status === 401 || error.response?.status === 400) {
          console.log("catch >>", error.response);
        }
        console.log(error.message);
      }

      setIsLoading(false);
    };
    fetchData();
  }, [navigate, token, url]);

  const removeData = async (id) => {
    try {
      const response = await axios.delete(`${url}/excess/delete/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });

      if (response.data) {
        alert(response.data.message);
        refreshPage();
      } else {
        alert("Une erreur est survenue, veuillez réessayer.");
      }
    } catch (error) {
      console.log("Data page - catch >", error.response);
    }
  };

  const ownData = data.filter(
    (folder) => currentUserId && folder.owner?._id === currentUserId
  );

  return isLoading ? (
    <main>
      <p>Chargement…</p>
    </main>
  ) : token ? (
    <div className="wrapper cards">
      {ownData.length === 0 && (
        <p className="empty">Vous n&apos;avez pas encore de ticket.</p>
      )}
      {ownData.map((folder) => (
        <Card key={folder._id} folder={folder} removeData={removeData} />
      ))}
    </div>
  ) : (
    <Welcome url={url} setUser={setUser} setUserData={setUserData} />
  );
};

export default LimitedAccess;
