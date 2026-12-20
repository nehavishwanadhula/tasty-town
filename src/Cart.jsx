
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css";
import { toast, ToastContainer } from "react-toastify";
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";
import QRCode from "react-qr-code";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart);

  const [quantities, setQuantities] = useState({});
  const [removedItems, setRemovedItems] = useState([]);

  const visibleItems = cartItems.filter(
    (item) => !removedItems.includes(item.id)
  );

  const getQuantity = (item) =>
    quantities[item.id] ?? item.quantity;
  
  let totalAmount = visibleItems.reduce( (total, item) => total + item.price * getQuantity(item),0
);
  let dispatch = useDispatch();

  return (
    
    <div className="cart-container">

    <ToastContainer position="top-right" autoClose={2000} />  
    <button onClick={() => {dispatch(clearCart());toast.error(`Cart Clear....!`);}}>  
                Clear Cart
              </button>

      {visibleItems.length === 0 ? (
        <div className="empty-cart">
          <h2>🛍️ Your Cart is Empty!</h2>
          <p>Please add some delicious food items.</p>
        </div>
      ) : (
        <>
          <div className="cart-list">

            {visibleItems.map((item) => (
              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/150x150?text=Food";
                  }}
                />

                <div className="cart-info">
                  <h2>{item.name}</h2>

                  <p>Price: ₹{item.price}</p>

                  <div className="quantity-control">
                    <button onClick={() => {dispatch(decrementCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                -
              </button>

                    <span>{getQuantity(item)}</span>

                    <button onClick={() => {dispatch(incrementCart(item));toast.success(`Product ${item.name} added to cart successfully!`);}}>  
                +
              </button>
                  </div>
                  <h3>
                    Total Price: ₹
                    {item.price * getQuantity(item)}
                  </h3>
                </div>
                <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <h3>
              Total Items: {visibleItems.reduce( (total, item) => total + getQuantity(item), 0 )}
            </h3>
            <h2>Grand Total: ₹{totalAmount}</h2>
            <QRCode value = {`upi://pay?pa=6303908119@ybl&pn=TastyTown&am=${totalAmount.toFixed(2)}&cu=INR`} />
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
