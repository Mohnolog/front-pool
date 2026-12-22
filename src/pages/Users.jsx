import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import User from "../components/User";

const GetAllUsers = ({ token, url, setUser }) => {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(token ? true : false);

  useEffect(() => {
    const fetchData = async () => {
      // setIsLoading(true);
      try {
        const response = await axios.get(`${url}/getAllUsers`, {
          headers: {
            Authorization: "Bearer " + token,
            //send formData with axios make this headers EXPLICIT !
            "Content-Type": "application/json",
          },
        });

        if (response.data.data) {
          setData(response.data.data);
          setCurrentUserId(response.data.currentUserId);
        } else {
          alert("Une erreur est survenue, veuillez réessayer.");
        }
        setIsLoading(false);
      } catch (error) {
        if (error.response?.status === 401 || error.response?.status === 400) {
          console.log("catch >>", error.response);
        }
        console.log(error.message);
      }
    };

    fetchData();
  }, [token, url]);

  return isLoading ? (
    <main>
      <p>Chargement…</p>
    </main>
  ) : (
    token && (
      <div className="wrapper cards">
        {data.map((folder) => {
          return (
            <User
              url={url}
              key={folder._id}
              folder={folder}
              isSelf={folder._id === currentUserId}
              token={token}
              // removeUser={removeUser}
              navigate={navigate}
              setUser={setUser}
            />
          );
        })}
      </div>
    )
  );
};

export default GetAllUsers;
