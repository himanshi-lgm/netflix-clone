import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <div className="footer">

      {/* TOP TEXT */}
      <p className="footer-top">
        Questions? Call 000-800-919-1743
      </p>

      {/* LINKS */}
      <div className="footer-links">

        <div className="footer-column">
          <a href="/">FAQ</a>
          <a href="/">Investor Relations</a>
          <a href="/">Privacy</a>
          <a href="/">Speed Test</a>
        </div>

        <div className="footer-column">
          <a href="/">Help Centre</a>git add
          <a href="/">Jobs</a>
          <a href="/">Cookie Preferences</a>
          <a href="/">Legal Notices</a>
        </div>

        <div className="footer-column">
          <a href="/">Account</a>
          <a href="/">Ways to Watch</a>
          <a href="/">Corporate Information</a>
          <a href="/">Only on watchxone-ui</a>
        </div>

        <div className="footer-column">
          <a href="/">Media Centre</a>
          <a href="/">Terms of Use</a>
          <a href="/">Contact Us</a>
        </div>

      </div>

      {/* LANGUAGE */}
      <div className="footer-language">
        <select>
          <option>English</option>
          <option>Hindi</option>
        </select>
      </div>

      {/* BOTTOM TEXT */}
      <p className="footer-country">watchxone-ui India</p>

      <p className="footer-note">
        This page is protected by Google reCAPTCHA to ensure
        you're not a bot.
      </p>

    </div>
  );
}

export default Footer;