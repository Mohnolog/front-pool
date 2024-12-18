import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import User from "../components/User";

const GetAllUsers = ({ token, url }) => {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(token ? true : false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`${url}/getAllUsers`, {
          headers: {
            Authorization: "Bearer " + token,
            //send formData with axios make this headers EXPLICIT !
            "Content-Type": "application/json",
          },
        });
        // console.log(response.data.data);

        if (response.data.data) {
          setData(response.data.data);
        } else {
          alert("une erreur est survenue, veuillez réessayer.");
        }
        setIsLoading(false);
      } catch (error) {
        if (error.response.status === 401 || error.response.status === 400) {
          console.log("catch >>", error.response);
        }
        console.log(error.message);
      }
    };

    fetchData();
  }, [token, url]);

  const removeUser = async (id) => {
    try {
      const { data } = await axios.delete(`${url}/user/delete/${id}`, {
        headers: {
          Authorization: "Bearer " + token,
          //send formData with axios make this headers EXPLICIT !
          "Content-Type": "application/json",
        },
      });
      console.log(data);

      if (data) {
        alert(data.message);
        console.log(data);
      } else {
        alert("Error");
      }
    } catch (error) {
      console.log("Food page - catch >", error.response);
    }
  };

  return isLoading ? (
    <main>
      <p>Loading...</p>
    </main>
  ) : token ? (
    <div className="wrapper">
      {data.map((folder) => {
        return (
          <User
            key={folder._id}
            folder={folder}
            token={token}
            removeUser={removeUser}
            navigate={navigate}
          />
        );
      })}
    </div>
  ) : (
    <div className="homeContainer">
      <h2>Pour accéder aux données: </h2>
      <Link className="homeLinks" to={"/login"}>
        Si vous avez déjà un compte veuillez vous connecter
      </Link>
      <Link className="homeLinks" to={"/signup"}>
        Ou créer un compte
      </Link>
    </div>
  );
};

export default GetAllUsers;
