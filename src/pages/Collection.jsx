import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Update from "./Update";
import CollectionDetails from "../components/CollectionDetails";
import Welcome from "../components/Welcome";

const Collection = ({ token, url, userType, setUser, setUserData }) => {
  const { id } = useParams();
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(token ? true : false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(`${url}/collection/${id}`, {
          headers: {
            Authorization: "Bearer " + token,
            //send formData with axios make this headers EXPLICIT !
            "Content-Type": "application/json",
          },
        });

        if (data) {
          setData(data);
          // console.log(data);
        }
      } catch (error) {
        console.log("Offer page - catch >", error.response);
      }

      setIsLoading(false);
    };
    fetchData();
  }, [id, token, url]);

  return isLoading ? (
    <main>
      <p>Chargement…</p>
    </main>
  ) : token && !data.collection ? (
    <p className="empty">Ticket introuvable.</p>
  ) : token ? (
    <div className="wrapper">
      <div className="card summary">
        {data.collection.owner && (
          <div className="user">
            {data.collection.owner.account.avatar && (
              <img
                className="user-image"
                src={data.collection.owner.account.avatar.secure_url}
                alt=""
              />
            )}
            <span>{data.collection.owner.account.username}</span>
          </div>
        )}
        <CollectionDetails collection={data.collection} />
      </div>
      <Update
        token={token}
        weight={data.collection.weight}
        freeAllowance={data.collection.freeAllowance}
        url={url}
        userType={userType}
      />
    </div>
  ) : (
    <Welcome url={url} setUser={setUser} setUserData={setUserData} />
  );
};

export default Collection;
