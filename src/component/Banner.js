import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Banner() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email) {
      alert("Please enter your email address.");
      return;
    }
    navigate("/login");
  };

  return (
    <div className="banner">
      <div className="overlay">

        {/* Navbar */}
        <div className="navbar">
          <img
            className="logo"
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix Logo"
          />
          <div className="navbar-right">
            <div className="language-box">
              <div className="dropdown">
                <select className="language-select">
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>
            </div>
            <Link to="/login">
              <button className="signin">Sign In</button>
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          <h1>Unlimited movies, TV shows, and more.</h1>
          <h3>Watch anywhere. Cancel anytime.</h3>
          <p>Enter your email address to get started.</p>
          <form className="email-form" onSubmit={handleSubmit}>
            <input
              className="email-input"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="email-submit" type="submit">
              Get Started
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Banner;