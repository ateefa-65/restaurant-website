import React from "react";
import "./Menu.css";

const Menu = () => {
  const dishes = [
    {
      name: "Chicken Biryani",
      price: "₹280",
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=85",
      description:
        "Fragrant basmati rice cooked with tender chicken and authentic Indian spices.",
    },

    {
      name: "Grilled Chicken with Butter",
      price: "₹350",
      image:
        "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=85",
      description:
        "Juicy grilled chicken served with rich buttery flavors and fresh herbs.",
    },

    {
      name: "Kadai Paneer",
      price: "₹240",
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=85",
      description:
        "Soft paneer cooked with capsicum, onions and traditional kadai masala.",
    },

    {
      name: "Classic Burger",
      price: "₹180",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85",
      description:
        "A delicious burger with fresh vegetables, cheese and our special sauce.",
    },

    {
      name: "Red Velvet Cake",
      price: "₹220",
      image:
        "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=85",
      description:
        "Soft red velvet sponge layered with creamy cheese frosting.",
    },
  ];

  return (
    <section className="menu-section" id="menu">

      {/* Menu Header */}
      <div className="menu-header">
        <p className="menu-subtitle">OUR SPECIALITIES</p>

        <h1>
          Our <span>Special Menu</span>
        </h1>

        <p className="menu-description">
          Enjoy our signature dishes prepared with fresh ingredients,
          authentic flavors, and a touch of love.
        </p>
      </div>


      {/* Food Cards */}
      <div className="menu-grid">

        {dishes.map((dish, index) => (
          <div className="food-card" key={index}>

            {/* Food Image */}
            <div className="image-box">
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
              />
            </div>


            {/* Food Details */}
            <div className="food-content">

              <h2>{dish.name}</h2>

              <p>{dish.description}</p>


              {/* Price + Button */}
              <div className="food-footer">

                <strong>{dish.price}</strong>

                <button type="button">
                  Order Now
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Menu;