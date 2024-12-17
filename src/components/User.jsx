import { Link } from "react-router-dom";

const User = ({ folder, removeUser }) => {
  function refreshPage() {
    window.location.reload(false);
  }
  return (
    <div>
      <div className="user-container">
        <Link>
          <div className="user">
            {folder.account.avatar && (
              <img
                className="user-image"
                src={folder.account.avatar.secure_url}
                alt={folder.product_name}
              />
            )}
            <span>{folder.account.username}</span>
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
        <button
          onClick={(e) => {
            e.preventDefault();
            removeUser(folder._id), refreshPage();
          }}
          className="cursor"
        >
          Delete User
        </button>
      </div>
    </div>
  );
};

export default User;
