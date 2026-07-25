import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* =================================
          FOOTER TOP
      ================================= */}

      <div className="footer-container">

        {/* Restaurant Info */}

        <div className="footer-column footer-about">

          <h2>
            Royal <span>Restaurant</span>
          </h2>

          <p>
            Delicious food, authentic flavors, and unforgettable
            dining experiences. Thank you for choosing Royal Restaurant.
          </p>

          <p className="footer-thank">
            Thank you for visiting. We hope to see you again!
          </p>

      

        </div>


        {/* Contact */}

        <div className="footer-column">

          <h3>
            Contact Us
          </h3>

          <p>
            📍 Main Street, City Center
            <br />
            New Delhi, India
          </p>

          <p>
            📞 +91 98765 43210
          </p>

          <p>
            ✉️ info@royalrestaurant.com
          </p>

        </div>


        {/* Social Media */}

        <div className="footer-column">

          <h3>
            Follow Us
          </h3>

          <p>
            Stay connected with us and
            follow our latest updates.
          </p>

          <div className="social-links">

            <a href="#" aria-label="Facebook">
              f
            </a>

            <a href="#" aria-label="Instagram">
              ◎
            </a>

            <a href="#" aria-label="Twitter">
              𝕏
            </a>

            <a href="#" aria-label="YouTube">
              ▶
            </a>

          </div>

        </div>

      </div>


      {/* =================================
          FOOTER BOTTOM
      ================================= */}

      <div className="footer-bottom">

        <p>
          © 2026 Royal Restaurant. All Rights Reserved.
        </p>

        <p>
          Made with <span>♥</span> for food lovers.
        </p>

      </div>

    </footer>
  );
};

export default Footer;