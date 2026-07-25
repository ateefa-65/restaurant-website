import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <section className="home">
      <div className="home-content">
        <h1>
          Welcome to <span>Royal Restaurant</span>
        </h1>

        <p>
          Experience delicious food, unforgettable flavors, and a warm dining
          atmosphere crafted with passion.
        </p>

        <div className="home-buttons">
          <button>Explore Menu</button>
          <button className="outline-btn">Book a Table</button>
        </div>
      </div>
    </section>
  );
};

export default Home;


