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
          alert(response.data.message);
          setUser(null);
          navigate("/");
          console.log("utilisateur auto supprimé");
        } else {
          alert("Une erreur est survenue, veuillez réessayer.");
        }
      } else {
        if (response.data) {
          alert(response.data.message);
          refreshPage();
          console.log("utilisateur tiers supprimé");
        } else {
          alert("Une erreur est survenue, veuillez réessayer.");
        }
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Une erreur est survenue, veuillez réessayer."
      );
      console.log("User page - catch >", error.response);
    }
  };
  return (
    <div className="card">
      <div className="user">
        {folder.account.avatar && (
          <img
            className="user-image"
            src={folder.account.avatar.secure_url}
            alt=""
          />
        )}
        <span>{folder.account.username}</span>
        <span className="user-role">
          {folder.userType === "User" ? "Utilisateur" : "Admin"}
        </span>
      </div>
      <button
        type="button"
        onClick={() => removeUser(folder._id)}
        className="delete-button"
      >
        Supprimer l&apos;utilisateur
      </button>
    </div>
  );
};

export default User;
