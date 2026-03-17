import "../App.css";
import { useNavigate } from "react-router-dom";


function Account() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Account Settings</h2>

      <div style={{
        display: "flex",
        alignItems: "center",
        marginTop: "20px",
        borderBottom: "1px dashed #ccc",
        paddingBottom: "15px"
      }}>
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          style={{
            borderRadius: "50%",
            width: "60px",
            height: "60px",
            marginRight: "15px"
          }}
        />

        <div>
          <h3 style={{ margin: 0 }}>Marry Doe</h3>
          <p style={{ margin: 0 }}>Marry@gmail.com</p>
        </div>
      </div>

      <p style={{ marginTop: "20px" }}>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore.
      </p>

      {/* ✅ Logout Button */}
      <button
        className="secondary"
        style={{ marginTop: "30px" }}
        onClick={() => navigate("/")}
      >
        Logout
      </button>
    </div>
  );
}

export default Account;