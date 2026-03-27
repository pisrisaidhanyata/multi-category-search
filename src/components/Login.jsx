import { Link, useNavigate } from "react-router-dom";
import "../App.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // after login go to home
    navigate("/");
  };

  return (
    <>
      {/* HEADER */}
      <div className="header">
        <div className="logo">ShopKart</div>

        <div className="header-right">
          <Link to="/">Home</Link>
          <button onClick={() => navigate("/")}>Logout</button>
        </div>
      </div>

      {/* LOGIN CENTER */}
      <div className="login-page">
        <div className="login-box">
          <h2>Login</h2>

          <input type="email" placeholder="Enter Email" />
          <input type="password" placeholder="Enter Password" />

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </>
  );
}