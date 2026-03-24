import "./TopBar.css";

const TopBar = ({ pageDescription }) => {
  const userName = localStorage.getItem("user name");
  const imgeProfile = localStorage.getItem("img profile");

  return (
    <nav>
      <h4>{pageDescription}</h4>
      <div className="profile-container">
        <div className="profile-image">
          <img src={imgeProfile} alt="userImage" />
        </div>
        <div className="user-name">
          <h2>{userName}</h2>
          <h3>Admin</h3>
        </div>
      </div>
    </nav>
  );
};

export default TopBar;
