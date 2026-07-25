import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">

      {/* =================================
          CONTACT HEADER
      ================================= */}

      <div className="contact-header">

        <p className="contact-subtitle">
          GET IN TOUCH
        </p>

        <h1>
          Contact <span>Royal</span>
        </h1>

        <div className="contact-line"></div>

        <p className="contact-description">
          We would love to hear from you. Whether you have a question,
          want to make a reservation, or simply want to say hello,
          feel free to reach out to us.
        </p>

      </div>


      {/* =================================
          CONTACT CONTAINER
      ================================= */}

      <div className="contact-container">


        {/* =================================
            CENTER- CONTACT INFO
        ================================= */}

        <div className="contact-info">


          {/* Location */}

          <div className="contact-card">

            <div className="contact-icon">
              📍
            </div>

            <div>
              <h3>
                Visit Us
              </h3>

              <p>
                Main Street, City Center
                <br />
                New Delhi, India
              </p>
            </div>

          </div>


          {/* Phone */}

          <div className="contact-card">

            <div className="contact-icon">
              📞
            </div>

            <div>
              <h3>
                Call Us
              </h3>

              <p>
                +91 98765 43210
                <br />
                +91 98765 12345
              </p>
            </div>

          </div>


          {/* Email */}

          <div className="contact-card">

            <div className="contact-icon">
              ✉️
            </div>

            <div>
              <h3>
                Email Us
              </h3>

              <p>
                info@royalrestaurant.com
                <br />
                reservations@royalrestaurant.com
              </p>
            </div>

          </div>


          {/* Opening Hours */}

          <div className="contact-card">

            <div className="contact-icon">
              🕐
            </div>

            <div>
              <h3>
                Opening Hours
              </h3>

              <p>
                Monday - Sunday
                <br />
                11:00 AM - 11:00 PM
              </p>
            </div>

          </div>


        </div>


       

        </div>

      

    </section>
  );
};

export default Contact;