import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserServices from "../services/UserServices";
import { CiLogin } from "react-icons/ci";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const bgStyle = {
    backgroundImage:
      'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80")',
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    width: "100%",
  };

  const overlayStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderRadius: "8px",
    padding: "30px",
    maxWidth: "400px",
    width: "100%",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!category) {
      alert("Please select a category");
      return;
    }

    try {
      const userService = new UserServices(category);
      const res = await userService.getAllUsers();
      const users = res.data;

      const found = users.find(
        (user) => user.email === email && user.password === password
      );

      if (found) {
        alert(`Welcome, ${found.fullName}`);
        navigate("/dashboard");
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An error occurred during login");
    }

    setEmail("");
    setPassword("");
  };

  return (
    <div style={bgStyle}>
      <div style={overlayStyle}>
        <div className="card-header text-center">
          <h2>Log In</h2>
        </div>
        <div className="card-body text-center">
          <form onSubmit={handleLogin}>
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <select
              className="form-control mb-3"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category.....</option>
              <option value="users">User</option>
              <option value="admin">Admin</option>
            </select>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <input type="checkbox" id="rememberMe" name="rememberMe" />
                <label htmlFor="rememberMe">Remember Me</label>
              </div>
              <div>
                <button
                  type="button"
                  className="btn btn-link"
                  style={{ textDecoration: "underline" }}
                  onClick={() => navigate("/forgotpassword")}
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-success"
              style={{ marginTop: "1rem" }}
            >
              <CiLogin /> Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
