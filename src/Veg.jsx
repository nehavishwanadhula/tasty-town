import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Veg() {
  const dispatch = useDispatch();

  const vegItems = [
    { id: 1, name: "Veg Biryani", price: 150, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 2, name: "Paneer Butter Masala", price: 180, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 3, name: "Veg Fried Rice", price: 130, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 4, name: "Masala Dosa", price: 90, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500" },
    { id: 5, name: "Veg Pizza", price: 200, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
    { id: 6, name: "Veg Burger", price: 120, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500" },
    { id: 7, name: "Paneer Tikka", price: 180, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500" },
    { id: 8, name: "Chole Bhature", price: 140, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500" },
    { id: 9, name: "Veg Noodles", price: 120, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 10, name: "Idli Sambar", price: 70, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 11, name: "Pav Bhaji", price: 110, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500" },
    { id: 12, name: "Veg Momos", price: 100, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500" },
    { id: 13, name: "Palak Paneer", price: 170, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 14, name: "Veg Manchurian", price: 130, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
    { id: 15, name: "Aloo Paratha", price: 80, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500" },
    { id: 16, name: "Mushroom Masala", price: 160, image: "https://images.unsplash.com/photo-1505576399270-565b52d4ac71?w=500" },
    { id: 17, name: "Veg Thali", price: 190, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500" },
    { id: 18, name: "Paneer Fried Rice", price: 150, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 19, name: "Cheese Sandwich", price: 100, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500" },
    { id: 20, name: "Gobi Manchurian", price: 130, image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500" }
  ];

  return (
    <div className="veg-container">
      

      <ToastContainer position="top-center" autoClose={3000} />

      <div className="veg-grid">
        {vegItems.map(item => (
          <div className="veg-card" key={item.id}>
            <div className="veg-image">
              <img src={item.image} alt={item.name}
                onError={e => {
                  e.currentTarget.src = "https://placehold.co/500x350?text=Veg+Food";
                }}
              />
              <span className="fresh-badge">Veg</span>
            </div>

            <div className="veg-details">
              <h3>{item.name}</h3>

              <div className="veg-footer">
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

export default Veg;