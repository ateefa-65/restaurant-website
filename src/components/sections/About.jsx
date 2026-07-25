import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-wrapper">

        <div className="about-text">
          <h2>
            About <span>Royal Restaurant</span>
          </h2>

          <p>
            Welcome to Royal Restaurant, where delicious flavors meet a
            beautiful dining experience. We serve freshly prepared dishes
            made with quality ingredients and passion.
          </p>

          <p>
            Our mission is to provide exceptional food, friendly service,
            and unforgettable moments for every guest.
          </p>

          <a href="#" className="about-btn">
            Learn More
          </a>
        </div>


        <div className="about-card">
          <div className="card-content">
            <h3>5+</h3>
            <p>Years of Experience</p>
          </div>

          <div className="card-content">
            <h3>30+</h3>
            <p>Special Dishes</p>
          </div>

          <div className="card-content">
            <h3>500+</h3>
            <p>Happy Customers</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
