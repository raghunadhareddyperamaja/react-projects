import React from "react";
import Login from "./LogIn";
import Home from "./Home";
import Register from "./Register";
import ForgotPassword from "./ForgotPassword";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="container">
      <BrowserRouter>
        {/* <ul>
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/login">LogIn</Link>
          </li>
          <li>
            <Link to="/register">Register</Link>
          </li>
          <li>
            <Link to="/forgotpassword">Forgot Password</Link>
          </li>
        </ul> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default NavBar;
