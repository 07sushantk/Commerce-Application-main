import React, { useState } from "react";
import "../comp_css/Login.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Registration = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", firstName: "", lastName: "", phoneNumber: "" });

  const handleInputChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/ecom/customers", form);
      if (response.status === 200) {
        alert("Registration successful!");
        navigate("/login");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error registering. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"><span>Shop</span>Zone</div>
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join us today — it's free!</p>
        <form onSubmit={handleSubmit}>
          {[
            { label: "First Name", name: "firstName", type: "text", placeholder: "John" },
            { label: "Last Name", name: "lastName", type: "text", placeholder: "Doe" },
            { label: "Email", name: "email", type: "email", placeholder: "john@example.com" },
            { label: "Phone Number", name: "phoneNumber", type: "text", placeholder: "9876543210" },
            { label: "Password", name: "password", type: "password", placeholder: "Create a password" },
          ].map((field) => (
            <div className="form-group" key={field.name}>
              <label>{field.label}</label>
              <input type={field.type} name={field.name} value={form[field.name]} onChange={handleInputChange} placeholder={field.placeholder} required />
            </div>
          ))}
          <button type="submit" className="auth-submit-btn">Create Account</button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login">Login here</Link></p>
      </div>
    </div>
  );
};

export default Registration;
