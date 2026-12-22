import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";
import Welcome from "../components/Welcome";

const Home = ({ token, url, setUser, setUserData }) => {
  function refreshPage() {
    window.location.reload(false);
  }
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(token ? true : false);

  useEffect(() => {
    const fetchData = async () => {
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
      console.log("Home page - catch >", error.response);
    }
  };

  return isLoading ? (
    <main>
      <p>Chargement…</p>
    </main>
  ) : token ? (
    <div className="wrapper cards">
      {data.length === 0 && (
        <p className="empty">Aucun ticket pour le moment.</p>
      )}
      {data.map((folder) => {
        return (
          <Card
            key={folder._id}
            folder={folder}
            token={token}
            removeData={removeData}
            navigate={navigate}
          />
        );
      })}
    </div>
  ) : (
    <Welcome url={url} setUser={setUser} setUserData={setUserData} />
  );
};

export default Home;
