import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Signup() {
  const navigate = useNavigate();   // 👈 ADD THIS

  const handleSignup = () => {
    navigate("/"); // 👈 Home page ki velthundi
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Signup</h2>

        <input placeholder="Full Name" />
        <input placeholder="Email" />
        <input placeholder="Phone Number" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        {/* 👇 ONLY THIS CHANGE */}
        <button className="login-btn" onClick={handleSignup}>
          Signup
        </button>
      </div>
    </div>
  );
}