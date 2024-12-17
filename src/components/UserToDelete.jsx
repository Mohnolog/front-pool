import { Link } from "react-router-dom";

const UserToDelete = ({ data, removeUser, setUser, navigate }) => {
  // function refreshPage() {
  //   window.location.reload(false);
  // }
  return (
    <div>
      <div className="user-container">
        <Link>
          <div className="user">
            {data.account.avatar && (
              <img
                className="user-image"
                src={data.account.avatar.secure_url}
                alt={data.product_name}
              />
            )}
            <span>{data.account.username}</span>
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
            removeUser(data._id),
              // refreshPage();
              setUser(null);
            navigate("/");
          }}
          className="cursor"
        >
          Delete User
        </button>
      </div>
    </div>
  );
};

export default UserToDelete;
