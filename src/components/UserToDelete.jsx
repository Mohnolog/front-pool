const UserToDelete = ({ data, removeUser }) => {
  return (
    <div className="card">
      <div className="user">
        {data.account.avatar && (
          <img
            className="user-image"
            src={data.account.avatar.secure_url}
            alt=""
          />
        )}
        <span>{data.account.username}</span>
      </div>
      <button
        type="button"
        onClick={() => removeUser(data._id)}
        className="delete-button"
      >
        Supprimer le compte
      </button>
    </div>
  );
};

export default UserToDelete;
