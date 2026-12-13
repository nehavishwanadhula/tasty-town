
import React from "react";
import "./Order.css";

function Order() {
  const orders = [
    {
      id: "TT1001",
      name: "Chicken Biryani",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500",
      quantity: 2,
      price: 300,
      status: "Delivered",
      date: "11 Dec 2026"
    },
    {
      id: "TT1002",
      name: "Delicious Pizza",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
      quantity: 1,
      price: 250,
      status: "On the Way",
      date: "11 Dec 2026"
    },
    {
      id: "TT1003",
      name: "Chocolate Cake",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
      quantity: 1,
      price: 180,
      status: "Preparing",
      date: "10 Dec 2026"
    }
  ];

  return (
    <div className="orders-page">

      <div className="orders-header">
        <span>YOUR FOOD JOURNEY</span>
        <h1>My Orders 🛍️</h1>
        <p>Track your orders and enjoy every delicious moment!</p>
      </div>

      <div className="orders-container">

        {orders.map((order) => (
          <div className="order-card" key={order.id}>

            <div className="order-top">
              <div>
                <h3>Order #{order.id}</h3>
                <p>{order.date}</p>
              </div>

              <span className={`order-status ${order.status.toLowerCase().replaceAll(" ", "-")}`}>
                {order.status}
              </span>
            </div>

            <div className="order-details">
              <img src={order.image} alt={order.name} />

              <div className="order-info">
                <h2>{order.name}</h2>
                <p>Quantity: {order.quantity}</p>
                <h3>₹{order.price * order.quantity}</h3>
              </div>
            </div>

            <div className="order-bottom">
              <p>🚴 Delivery to your doorstep</p>
              <button onClick={() => alert("Order ID: " + order.id)}>
                View Details
              </button>
            </div>

          </div>
        ))}

      </div>

      <div className="orders-footer">
        <h2>Thank You for Choosing Tasty Town! ❤️</h2>
        <p>Great food, great taste, and happy moments.</p>
      </div>

    </div>
  );
}

export default Order;
