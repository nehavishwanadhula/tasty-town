
import React from "react";
import "./CoolDrinks.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function CoolDrinks() {
  const dispatch = useDispatch();

  const drinks = [
    { id: 81, name: "Fresh Orange Juice", price: 80, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
    { id: 82, name: "Mango Milkshake", price: 100, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
    { id: 83, name: "Strawberry Smoothie", price: 120, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500" },
    { id: 84, name: "Cold Coffee", price: 110, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },
    { id: 85, name: "Chocolate Milkshake", price: 130, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },
    { id: 86, name: "Fresh Lime Soda", price: 60, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1513558161293-cdaa6d2e4f4?w=500" },
    { id: 87, name: "Watermelon Juice", price: 70, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1525385133512-2f3f7a5c1e6b?w=500" },
    { id: 88, name: "Pineapple Juice", price: 80, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500" },
    { id: 89, name: "Blueberry Smoothie", price: 140, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500" },
    { id: 90, name: "Oreo Shake", price: 140, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
    { id: 91, name: "Lemon Iced Tea", price: 70, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500" },
    { id: 92, name: "Mint Mojito", price: 90, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1513558161293-cdaa6d2e4f4?w=500" },
    { id: 93, name: "Tender Coconut Water", price: 50, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1525385133512-2f3f7a5c1e6b?w=500" },
    { id: 94, name: "Pomegranate Juice", price: 100, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500" },
    { id: 95, name: "Banana Milkshake", price: 90, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },
    { id: 96, name: "Vanilla Milkshake", price: 110, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
    { id: 97, name: "Green Apple Juice", price: 90, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
    { id: 98, name: "Cold Chocolate", price: 120, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1543255006-d6395b6f1171?w=500" },
    { id: 99, name: "Peach Iced Tea", price: 80, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500" },
    { id: 100, name: "Mixed Fruit Juice", price: 110, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500" }
  ];

  return (
    <div className="drinks-container">

      <ToastContainer position="top-center" autoClose={2000} />

      <div className="drinks-heading">
        
      </div>

      <div className="drinks-grid">
        {drinks.map((item) => (
          <div className="drinks-card" key={item.id}>

            <div className="drinks-image">
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/500x350?text=Cool+Drink";
                }}
              />
              <span className="drinks-badge">Refreshing</span>
            </div>

            <div className="drinks-details">
              <h3>{item.name}</h3>
              <p>{item.quantity}</p>

              <div className="drinks-footer">
                <h3>₹{item.price}</h3>

                <button onClick={() => {
                  dispatch(addToCart(item));
                  toast.success(item.name + " added to cart!");
                }}>
                  Add to Cart
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default CoolDrinks;
