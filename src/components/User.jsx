import axios from "axios";

const User = ({ folder, isSelf, url, token, setUser, navigate }) => {
  function refreshPage() {
    window.location.reload(false);
  }
  const removeUser = async (id) => {
    try {
      const response = await axios.delete(`${url}/user/delete/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });

      if (isSelf) {
        if (response.data) {
          refreshPage();
          alert(response.data.message);
          setUser(null);
          navigate("/");
          console.log("utilisateur auto supprimé");
        } else {
          alert("Error");
        }
      } else {
        if (response.data) {
          refreshPage();
          alert(response.data.message);
          console.log("utilisateur tiers supprimé");
        } else {
          alert("Error");
        }
      }
    } catch (error) {
      console.log("User page - catch >", error.response);
    }
  };
  return (
    <div>
      <div className="user-container">
        <div className="user">
          {folder.account.avatar && (
            <img
              className="user-image"
              src={folder.account.avatar.secure_url}
              alt={folder.resource_type}
            />
          )}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              paddingTop: "30px",
            }}
          >
            <span>{`${folder.account.username}`}</span>
            <br />
            <span>{folder.userType === "User" ? "Customer" : "Admin"}</span>
          </div>
        </div>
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
            removeUser(folder._id);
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
