import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function NonVeg() {
  const dispatch = useDispatch();

  const nonVegItems = [
    { id: 21, name: "Chicken Biryani", price: 180, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 22, name: "Mutton Biryani", price: 250, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500" },
    { id: 23, name: "Chicken 65", price: 170, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500" },
    { id: 24, name: "Butter Chicken", price: 220, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 25, name: "Chicken Tikka", price: 200, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 26, name: "Tandoori Chicken", price: 260, image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500" },
    { id: 27, name: "Chicken Lollipop", price: 190, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500" },
    { id: 28, name: "Chicken Fried Rice", price: 150, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 29, name: "Chicken Noodles", price: 140, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 30, name: "Fish Fry", price: 190, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 31, name: "Fish Curry", price: 180, image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=500" },
    { id: 32, name: "Prawns Fry", price: 230, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
    { id: 33, name: "Prawn Biryani", price: 250, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
    { id: 34, name: "Egg Biryani", price: 140, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
    { id: 35, name: "Egg Curry", price: 110, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500" },
    { id: 36, name: "Mutton Curry", price: 260, image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500" },
    { id: 37, name: "Chicken Shawarma", price: 130, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" },
    { id: 38, name: "Chicken Burger", price: 150, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500" },
    { id: 39, name: "Grilled Chicken", price: 240, image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500" },
    { id: 40, name: "Chicken Kebab", price: 200, image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=500" }
  ];

  return (
    <div className="nonveg-container">
      
      <ToastContainer position="top-center" autoClose={3000} />

      <div className="nonveg-grid">
        {nonVegItems.map(item => (
          <div className="nonveg-card" key={item.id}>
            <div className="nonveg-image">
              <img
                src={item.image}
                alt={item.name}
                onError={e => {
                  e.currentTarget.src = "https://placehold.co/500x350?text=Non-Veg+Food";
                }}
              />
              <span className="fresh-badge">Non-Veg</span>
            </div>

            <div className="nonveg-details">
              <h3>{item.name}</h3>

              <div className="nonveg-footer">
                <h3>₹{item.price}</h3>

                <button onClick={() => {
                  dispatch(addToCart(item));
                  toast.success(`${item.name} added to cart!`);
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

export default NonVeg;