
import React from "react";
import "./Dessert.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Dessert() {
  const dispatch = useDispatch();

  const desserts = [
    { id: 41, name: "Chocolate Cake", price: 120, quantity: "1 Slice", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 42, name: "Black Forest Cake", price: 150, quantity: "1 Slice", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500" },
    { id: 43, name: "Red Velvet Cake", price: 180, quantity: "1 Slice", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500" },
    { id: 44, name: "Chocolate Brownie", price: 100, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
    { id: 45, name: "Strawberry Ice Cream", price: 80, quantity: "2 Scoops", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500" },
    { id: 46, name: "Vanilla Ice Cream", price: 70, quantity: "2 Scoops", image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500" },
    { id: 47, name: "Chocolate Ice Cream", price: 90, quantity: "2 Scoops", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    
    { id: 51, name: "Cupcake", price: 80, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
    { id: 52, name: "Donut", price: 70, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 53, name: "Cheesecake", price: 140, quantity: "1 Slice", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
    { id: 54, name: "Waffles", price: 120, quantity: "1 Plate", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500" },
    { id: 55, name: "Pancakes", price: 110, quantity: "1 Plate", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500" },
    { id: 56, name: "Macarons", price: 130, quantity: "4 Pieces", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500" },
    { id: 57, name: "Tiramisu", price: 160, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500" },
    { id: 58, name: "Fruit Salad", price: 90, quantity: "1 Bowl", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500" },
    { id: 59, name: "Chocolate Mousse", price: 120, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1511715112108-9acc3c3ff9b8?w=500" },
    { id: 60, name: "Apple Pie", price: 130, quantity: "1 Slice", image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=500" },

    { id: 61, name: "Oreo Milk Cake", price: 140, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 62, name: "Caramel Pudding", price: 90, quantity: "1 Bowl", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
    { id: 63, name: "Chocolate Lava Cake", price: 130, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
    { id: 64, name: "Blueberry Cheesecake", price: 170, quantity: "1 Slice", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
    { id: 65, name: "Mango Mousse", price: 110, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
    { id: 66, name: "Choco Chip Cookies", price: 80, quantity: "4 Pieces", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500" },
    { id: 67, name: "Strawberry Cupcake", price: 90, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
    { id: 68, name: "Chocolate Eclair", price: 100, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 69, name: "Apple Crumble", price: 130, quantity: "1 Bowl", image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=500" },
    { id: 70, name: "Kunafa", price: 180, quantity: "1 Plate", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
    { id: 71, name: "Rasmalai", price: 90, quantity: "2 Pieces", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=500" },
    { id: 72, name: "Kaju Katli", price: 120, quantity: "5 Pieces", image: "https://images.unsplash.com/photo-1605197161470-5d2b4a6c9c6b?w=500" },
    { id: 73, name: "Kulfi", price: 70, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500" },
    { id: 74, name: "Falooda", price: 130, quantity: "1 Glass", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
    { id: 75, name: "Churros", price: 110, quantity: "5 Pieces", image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=500" },
    { id: 76, name: "Donut with Sprinkles", price: 85, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 77, name: "Banana Split", price: 150, quantity: "1 Bowl", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 78, name: "Pistachio Ice Cream", price: 100, quantity: "2 Scoops", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500" },
    { id: 79, name: "Coconut Pudding", price: 95, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
    { id: 80, name: "Chocolate Fudge", price: 140, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" }
  ];

  return (
    <div className="dessert-container">
      <ToastContainer position="top-center" autoClose={2000} />

      <div className="dessert-heading">
       
      </div>

      <div className="dessert-grid">
        {desserts.map((item) => (
          <div className="dessert-card" key={item.id}>
            <div className="dessert-image">
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/500x350?text=Dessert";
                }}
              />
              <span className="dessert-badge">Sweet</span>
            </div>

            <div className="dessert-details">
              <h3>{item.name}</h3>
              <p>{item.quantity}</p>

              <div className="dessert-footer">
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

export default Dessert;
