import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserServices from "../services/UserServices";
import { FaCashRegister } from "react-icons/fa";

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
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
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderRadius: "8px",
    padding: "30px",
    maxWidth: "400px",
    width: "100%",
    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
  };

  const handleRegister = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  if (!category) {
    setError("Please select a category.");
    return;
  }

  setError("");

  const fullName = `${firstName.trim()} ${lastName.trim()}`;

  try {
    // Fetch both users and admin to find global max ID
    const usersService = new UserServices("users");
    const adminService = new UserServices("admin");

    const [usersRes, adminRes] = await Promise.all([
      usersService.getAllUsers(),
      adminService.getAllUsers(),
    ]);

    const allUsers = [...usersRes.data, ...adminRes.data];
    const maxId =
      allUsers.length > 0 ? Math.max(...allUsers.map((u) => Number(u.id))) : 0;

    const newUser = {
      id: maxId + 1,
      fullName,
      email,
      password,
    };

    const userService = new UserServices(category);
    await userService.Register(newUser);

    alert("Successfully Registered");
    navigate("/login");

    // Reset form
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setCategory("");
  } catch (error) {
    // console.error("Registration failed:", error);
    alert("Failed to register user");
  }
};


  return (
    <div style={bgStyle}>
      <div style={overlayStyle}>
        <div className="card-header text-center">
          <h2>Register</h2>
        </div>
        <div className="card-body text-center">
          <form onSubmit={handleRegister}>
            <div className="d-flex gap-2">
              <div className="col-6">
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="firstName"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="col-6">
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="lastName"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-control"
                value={category}
                required
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">.....Select Category.....</option>
                <option value="users">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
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
                Confirm Password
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
              <input type="checkbox" id="T&C" name="T&C" value="" required />
              <label htmlFor="T&C"> I Agree with T&C </label>
            </div>

            <button type="submit" className="btn btn-primary">
              <FaCashRegister /> Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
