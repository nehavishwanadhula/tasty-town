
import React, { useState } from "react";
import { useSelector } from "react-redux";
import "./Cart.css";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart);

  const [quantities, setQuantities] = useState({});
  const [removedItems, setRemovedItems] = useState([]);

  const visibleItems = cartItems.filter(
    (item) => !removedItems.includes(item.id)
  );

  const getQuantity = (item) =>
    quantities[item.id] ?? item.quantity;

  const increment = (item) => {
    setQuantities({
      ...quantities,
      [item.id]: getQuantity(item) + 1
    });
  };

  const decrement = (item) => {
    if (getQuantity(item) > 1) {
      setQuantities({
        ...quantities,
        [item.id]: getQuantity(item) - 1
      });
    }
  };

  const removeItem = (id) => {
    setRemovedItems([...removedItems, id]);
  };

  let totalAmount = visibleItems.reduce(
    (total, item) =>
      total + item.price * getQuantity(item),
    0
  );

  return (
    <div className="cart-container">

      <div className="cart-heading">
        <h1>🛒 My Cart Details</h1>
        <p>Your Favourite Food Is Waiting For You!</p>
      </div>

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
                    <button onClick={() => decrement(item)}>
                      −
                    </button>

                    <span>{getQuantity(item)}</span>

                    <button onClick={() => increment(item)}>
                      +
                    </button>
                  </div>

                  <h3>
                    Total Price: ₹
                    {item.price * getQuantity(item)}
                  </h3>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  🗑 Remove
                </button>

              </div>
            ))}

          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <h3>
              Total Items: {
                visibleItems.reduce(
                  (total, item) => total + getQuantity(item),
                  0
                )
              }
            </h3>

            <h2>Grand Total: ₹{totalAmount}</h2>

            <button className="checkout-btn">
              Proceed to Checkout →
            </button>
          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
