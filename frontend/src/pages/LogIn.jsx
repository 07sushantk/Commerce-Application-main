import React, { useState, useEffect } from "react";
import "../comp_css/Login.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

  useEffect(() => {
    document.title = "ShopZone | Login";
    return () => { document.title = "ShopZone"; };
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const authHeader = `Basic ${btoa(`${form.username}:${form.password}`)}`;
      const response = await axios.get("http://localhost:8080/ecom/signIn", {
        headers: { Authorization: authHeader },
      });
      if (response.headers.authorization !== undefined) {
        localStorage.setItem("jwtToken", response.headers.authorization);
        localStorage.setItem("name", response.data.firstNAme || "User");
        localStorage.setItem("userid", response.data.id);
        alert("Login successfully");
        navigate("/");
      } else {
        alert("Invalid Credentials");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        alert("Invalid credentials. Please try again.");
      } else {
        alert("Error during login. Please try again later.");
      }
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><span>Shop</span>Zone</div>
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Login to your account</p>
        <form onSubmit={submitHandler}>
          <div className="form-group">
            <label>Email / Username</label>
            <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Enter your password" required />
          </div>
          <button type="submit" className="auth-submit-btn">Login</button>
        </form>
        <p className="auth-link">Don't have an account? <Link to="/register-user">Register here</Link></p>
      </div>
    </div>
  );
};

export default Login;
