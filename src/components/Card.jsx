import { Link } from "react-router-dom";
import CollectionDetails from "./CollectionDetails";

const Card = ({ folder, removeData }) => {
  return (
    <div className="card">
      <Link className="user" to={`/user/${folder.owner._id}`}>
        {folder.owner.account.avatar && (
          <img
            className="user-image"
            src={folder.owner.account.avatar.secure_url}
            alt=""
          />
        )}
        <span>{folder.owner.account.username}</span>
      </Link>
      <Link className="product-container" to={`/collection/${folder._id}`}>
        <CollectionDetails collection={folder} />
      </Link>
      <button
        type="button"
        onClick={() => removeData(folder._id)}
        className="delete-button"
      >
        Supprimer le ticket
      </button>
    </div>
  );
};

export default Card;
