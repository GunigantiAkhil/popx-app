import { useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Create your PopX account</h2>

      <label>Full Name*</label>
      <input placeholder="Enter full name" />

      <label>Phone number*</label>
      <input placeholder="Enter phone number" />

      <label>Email address*</label>
      <input placeholder="Enter email address" />

      <label>Password*</label>
      <input type="password" placeholder="Enter password" />

      <label>Company name</label>
      <input placeholder="Enter company name" />

      <p>Are you an Agency?*</p>

      <div>
        <input type="radio" name="agency" /> Yes
        <input type="radio" name="agency" /> No
      </div>

      <button className="primary" onClick={() => navigate("/account")}>
        Create Account
      </button>
    </div>
  );
}

export default Register;