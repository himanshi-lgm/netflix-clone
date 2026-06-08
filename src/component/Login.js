import React from "react";
import "./Login.css";

function Login() {
  return (
    <div className="login-page">

      {/* Navbar */}
      <div className="login-navbar">

        <img
          className="login-logo"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix"
        />

        <button className="login-signin-btn">
          Sign In
        </button>

      </div>

      {/* Login Form */}
      <div className="login-container">

        <h1>
          Welcome back! Joining Netflix is easy.
        </h1>

        <p>
          Sign in and you will be watching in no time.
        </p>

        <input
          type="email"
          placeholder="Email or mobile number"
        />

        <p className="message">
          Message and data rates may apply
        </p>

        <button className="code-btn">
          Send sign-in code
        </button>

        <h3>OR</h3>

        <button className="password-btn">
          Use password
        </button>

        <div className="remember">

          <input type="checkbox" />

          <span>Remember me</span>

        </div>

        <h4>
          New to Netflix? <span>Sign up now.</span>
        </h4>

        <small>
          This page is protected by Google reCAPTCHA
          to ensure you're not a bot.
        </small>

      </div>
    </div>
  );
}

export default Login;
