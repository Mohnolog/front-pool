import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Update from "./Update";

const Collection = ({ token, url }) => {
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
      <p>Loading...</p>
    </main>
  ) : token ? (
    <div className="signup-form">
      <Link to={`/excess/update/${data.collection._id}`}>
        <div className="product-container">
          <div className="user">
            {data.collection.owner.account.avatar && (
              <img
                className="user-image"
                src={data.collection.owner.account.avatar.secure_url}
                alt={data.collection.owner.account.avatar.resource_type}
              />
            )}
            <span>{data.collection.owner.account.username}</span>
          </div>
          <div>
            {/* <img src={folder.product_image.secure_url} alt={folder.product_name} /> */}
            <p> weightExcess: {data.collection.weightExcess}</p>
            <span>price: {data.collection.price} €</span>
            <p> yBags: {data.collection.yBags}</p>
            <div>
              {data.collection.weight ? (
                <div>
                  <span>weight= {data.collection.weight}</span>
                </div>
              ) : null}

              <p> jBags: {data.collection.jBags}</p>
            </div>

            {data.collection.freeAllowance ? (
              <div>
                <span>freeAllowance= {data.collection.freeAllowance}</span>
              </div>
            ) : null}
          </div>
        </div>
      </Link>
      <Update
        token={token}
        weight={data.collection.weight}
        freeAllowance={data.collection.freeAllowance}
        url={url}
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

export default Collection;
