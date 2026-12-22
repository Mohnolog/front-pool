import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";

const LimitedAccess = ({ token, url }) => {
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
          alert("une erreur est survenue, veuillez réessayer.");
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
        refreshPage();
        alert(response.data.message);
      } else {
        alert("Error");
      }
    } catch (error) {
      console.log("Data page - catch >", error.response);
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
          currentUserId &&
          folder.owner?._id === currentUserId && (
            <Card
              key={folder._id}
              folder={folder}
              token={token}
              removeData={removeData}
              navigate={navigate}
            />
          )
        );
      })}
    </div>
  ) : (
    <div className="homeContainer">
      <h2>To access data </h2>
      <Link className="homeLinks" to={"/login"}>
        Login Page
      </Link>
      <Link className="homeLinks" to={"/signup"}>
        Sign Up Page
      </Link>
    </div>
  );
};

export default LimitedAccess;
