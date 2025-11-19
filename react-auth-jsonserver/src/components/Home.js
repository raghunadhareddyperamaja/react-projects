import React from "react";
import { CiLogin } from "react-icons/ci";
import { FaCashRegister } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const bgStyle = {
    backgroundImage:
      'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80")',
    // backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    width: "100%",
  };

  const overlayStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderRadius: "8px",
    padding: "30px",
    maxWidth: "400px",
    width: "100%",
    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
  };

  return (
    <div style={bgStyle}>
      <div style={overlayStyle}>
        <div className="card-header text-center">
          <h1>Welcome to My Page</h1>
        </div>
        <div className="card-body text-center">
          <p>If you are already our Customer</p>
          <button
            className="btn btn-success mb-3 w-100"
            onClick={() => navigate("/login")}
          >
            <CiLogin />
            Log In
          </button>

          <p>If you are not our Customer</p>
          <button
            className="btn btn-primary w-100"
            onClick={() => navigate("/register")}
          >
            <FaCashRegister />
            Register
          </button>
          {/* Forgot Password Link */}
          <p className="mt-3">
            <button
              className="btn btn-link"
              style={{ textDecoration: "underline" }}
              onClick={() => navigate("/forgotpassword")}
            >
              Forgot Password?
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
