import React, { useState } from "react";
import UserServices from "../services/UserServices";
import { Link, useNavigate } from "react-router-dom";
import { MdLockReset } from "react-icons/md";

const ForgotPassword = () => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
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
    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!category) {
      setError("Please select a category.");
      return;
    }

    if (!id) {
      setError("Please enter a valid user ID.");
      return;
    }

    if (!password || !confirmPassword) {
      setError("Please fill both password fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");

    try {
      const userService = new UserServices(category);
      const res = await userService.getAllUsers();
      const users = res.data;

      const foundUser = users.find((user) => String(user.id) === String(id));

      if (!foundUser) {
        setError("User ID is not registered.");
        return;
      }

      const updatedUser = { ...foundUser, password };

      await userService.updateUser(foundUser.id, updatedUser);

      alert("Password updated successfully.");
      navigate("/login");

      setId("");
      setPassword("");
      setConfirmPassword("");
      setCategory("");
    } catch (error) {
      console.error("Error updating password:", error);
      setError("An error occurred while updating the password.");
    }
  };

  return (
    <div style={bgStyle}>
      <div style={overlayStyle}>
        <div className="card-header text-center">
          <h2>Forgot Password</h2>
        </div>
        <div className="card-body text-center">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="category" className="form-label">
                Select Category
              </label>
              <select
                id="category"
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category.....</option>
                <option value="users">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="id" className="form-label">
                Enter your registered User ID
              </label>
              <input
                type="text"
                className="form-control"
                id="id"
                value={id}
                onChange={(e) => setId(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                New Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm New Password
              </label>
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <div className="mb-3">
              <p>
                Don't have an account?{" "}
                <Link to="/register" style={{ textDecoration: "underline" }}>
                  Register
                </Link>
              </p>
            </div>

            <button type="submit" className="btn btn-primary">
              <MdLockReset />
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
