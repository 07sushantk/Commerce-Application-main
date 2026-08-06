import React from "react";
import { useNavigate } from "react-router-dom";
import "../comp_css/Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faSearch, faUser, faRightFromBracket } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const navigate = useNavigate();
  let userId = localStorage.getItem("userid");
  let name = localStorage.getItem("name");

  const handleLogoutClick = () => {
    localStorage.removeItem("userid");
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("cartid");
    localStorage.removeItem("name");
    alert("Logout Successfully.....");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h3 onClick={() => navigate("/")}><span>Shop</span>Zone</h3>
      </div>

      <div className="search-bar">
        <input type="text" placeholder="Search for products, brands and more..." onClick={() => navigate("/product")} readOnly />
        <button className="search-icon-btn" onClick={() => navigate("/product")}>
          <FontAwesomeIcon icon={faSearch} />
        </button>
      </div>

      <div className="iconbutton">
        <button className="nav-btn" onClick={() => navigate("/user/cart")}>
          <FontAwesomeIcon icon={faCartShopping} className="cart-icon" />
          Cart
        </button>

        {userId ? (
          <>
            <button className="nav-btn" onClick={() => navigate("/user/order-details")}>
              <FontAwesomeIcon icon={faUser} className="user-icon" />
              {name || "Profile"}
            </button>
            <button className="nav-btn logout" onClick={handleLogoutClick}>
              <FontAwesomeIcon icon={faRightFromBracket} />
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="nav-btn" onClick={() => navigate("/login")}>
              <FontAwesomeIcon icon={faUser} className="user-icon" />
              Login
            </button>
            <button className="nav-btn" onClick={() => navigate("/register-user")}>
              Sign Up
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
