import { Link } from "react-router-dom";

const Card = ({ folder, removeData }) => {
  // function refreshPage() {
  //   window.location.reload(false);
  // }

  return (
    <div>
      <div className="user-container">
        <Link
          className="product-container"
          to={`/user/${folder.owner._id}`}
          key={folder.owner._id}
        >
          <div className="user">
            {folder.owner.account.avatar && (
              <img
                className="user-image"
                src={folder.owner.account.avatar.secure_url}
                alt={folder.owner.account.avatar.resource_type}
              />
            )}
            <span>{folder.owner.account.username}</span>
          </div>
        </Link>
      </div>
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-around",
          marginBottom: "10px",
        }}
      >
        <Link
          className="product-container"
          to={`/collection/${folder._id}`}
          key={folder._id}
        >
          {/* <img src={folder.product_image.secure_url} alt={folder.product_name} /> */}
          <span>{folder.date}</span>
          <h1>price: {folder.price} €</h1>
          <span> yBags: {folder.yBags}</span>
          <span> weightExcess: {folder.weightExcess}</span>
          {/* {<span>{`weight: ${folder.weight}`}</span>} */}
          {<span>{`weight: ${folder.weight}`}</span>}
          <span> jBags: {folder.jBags}</span>
          <span>{`freeAllowance: ${folder.freeAllowance}`}</span>
        </Link>

        <button
          onClick={(e) => {
            e.preventDefault();
            removeData(folder._id);
          }}
          className="cursor"
        >
          Delete Collection
        </button>
      </div>
    </div>
  );
};

export default Card;
