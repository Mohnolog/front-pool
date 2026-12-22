import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import UserToDelete from "../components/UserToDelete";

const UserDeleteSelf = ({ token, url, setUser, setUserData, userType }) => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(token ? true : false);

  useEffect(() => {
    const fetchData = async () => {
      // setIsLoading(true);
      try {
        const response = await axios.get(`${url}/user/${id}`, {
          headers: {
            Authorization: "Bearer " + token,
            //send formData with axios make this headers EXPLICIT !
            "Content-Type": "application/json",
          },
        });

        if (response.data) {
          setData(response.data.data);
          setCurrentUserId(response.data.currentUserId);
        } else {
          alert("Une erreur est survenue, veuillez réessayer.");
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
  }, [id, token, url]);

  const removeUser = async (id) => {
    try {
      const response = await axios.delete(`${url}/user/delete/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });

      if (response.data) {
        alert(response.data.message);
        if (id === currentUserId) {
          // Compte supprimé par son propriétaire : on le déconnecte
          setUser(null);
          setUserData("");
          navigate("/");
        } else {
          navigate("/users");
        }
      } else {
        alert("Une erreur est survenue, veuillez réessayer.");
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Une erreur est survenue, veuillez réessayer."
      );
      console.log("User page - catch >", error.response);
    }
  };

  return isLoading ? (
    <main>
      <p>Chargement…</p>
    </main>
  ) : data?._id && (userType === "Admin" || data._id === currentUserId) ? (
    <div className="wrapper cards">
      <UserToDelete
        token={token}
        removeUser={removeUser}
        navigate={navigate}
        data={data}
        setUser={setUser}
        setIsLoading={setIsLoading}
      />
    </div>
  ) : (
    <p className="empty">Compte introuvable.</p>
  );
};

export default UserDeleteSelf;
