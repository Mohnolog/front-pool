import { useNavigate, useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import UserToDelete from "../components/UserToDelete";

const UserDeleteSelf = ({ token, url, setUser }) => {
  // console.log(token);

  const { id } = useParams();

  const navigate = useNavigate();

  const [data, setData] = useState([]);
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
  }, [id, token, url]);

  const removeUser = async (id) => {
    try {
      const response = await axios.delete(
        `${url}/user/delete/${id}`
        //   , {
        //   headers: {
        //     Authorization: "Bearer " + token,
        //     //send formData with axios make this headers EXPLICIT !
        //     "Content-Type": "application/json",
        //   },
        // }
      );

      if (response) {
        console.log(response);
        alert(response.data.message);
        setUser(null);
        setIsLoading(false);
        navigate("/");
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
  ) : token === data.token ? (
    <div className="wrapper">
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

export default UserDeleteSelf;
