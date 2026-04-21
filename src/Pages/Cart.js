import React, { useContext } from "react";
import { CartContext } from "../Component/Context/CartContext";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = cartItems.length > 0 ? 10 : 0;
  const total = subtotal + shipping;

  return (
    <div className="px-5 lg:px-[80px] mb-[200px]">

      {/* HEADER */}
      <h2 className="text-3xl mt-10 mb-6">YOUR CART</h2>

      {/* TABLE HEADER */}
      <div className="hidden lg:flex justify-between font-semibold border-b pb-3">
        <div className="w-[40%]">Product</div>
        <div className="w-[15%] text-center">Size</div>
        <div className="w-[20%] text-center">Quantity</div>
        <div className="w-[15%] text-center">Price</div>
        <div className="w-[10%] text-center">Remove</div>
      </div>

      {/* CART ITEMS */}
      {cartItems.length === 0 ? (
        <div className="mt-6">
          <p className="text-gray-500">Cart is empty</p>

          {/* Add Products Button */}
          <Link
            to="/"
            className="inline-block mt-4 bg-black text-white px-5 py-2"
          >
            Add Products
          </Link>
        </div>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id + item.size}
            className="flex flex-col lg:flex-row items-center justify-between py-6 border-b"
          >

            {/* PRODUCT */}
            <div className="flex items-center gap-4 w-full lg:w-[40%]">
              <img
                src={
                  Array.isArray(item.image)
                    ? item.image[0]
                    : item.image
                }
                className="w-[90px] h-[90px] object-cover"
                alt="product"
              />

              <div>
                <h2 className="font-medium">{item.name}</h2>
                <p className="text-gray-500 text-sm">
                  ${item.price}
                </p>
              </div>
            </div>

            {/* SIZE */}
            <div className="w-full lg:w-[15%] flex justify-center mt-3 lg:mt-0">
              <div className="border w-10 h-10 flex items-center justify-center">
                {item.size}
              </div>
            </div>

            {/* QUANTITY */}
            <div className="w-full lg:w-[20%] flex justify-center items-center gap-3 mt-3 lg:mt-0">
              <button
                onClick={() => decreaseQty(item.id, item.size)}
                className="px-3 py-1 border rounded"
              >
                -
              </button>

              <span className="w-6 text-center">
                {item.quantity}
              </span>

              <button
                onClick={() => increaseQty(item.id, item.size)}
                className="px-3 py-1 border rounded"
              >
                +
              </button>
            </div>

            {/* PRICE */}
            <div className="w-full lg:w-[15%] text-center font-medium mt-3 lg:mt-0">
              ${item.price * item.quantity}
            </div>

            {/* REMOVE */}
            <div className="w-full lg:w-[10%] flex justify-center mt-3 lg:mt-0">
              <button
                onClick={() => removeItem(item.id, item.size)}
                className="text-red-500 text-xl"
              >
                🗑️
              </button>
            </div>

          </div>
        ))
      )}

      {/* TOTAL */}
      {cartItems.length > 0 && (
        <div className="flex justify-end mt-10">
          <div className="w-[300px] space-y-2">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${shipping}</span>
            </div>

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>${total}</span>
            </div>

          </div>
        </div>
      )}

      {/* CHECKOUT */}
      <div className="flex justify-end mt-6">
        <button
          onClick={() => {
            if (cartItems.length === 0) {
              alert("Cart is empty! Please add products first.");
              navigate("/");
            } else {
              navigate("/delivery");
            }
          }}
          className={`w-[200px] h-[40px] flex items-center justify-center text-white ${
            cartItems.length === 0 ? "bg-gray-400" : "bg-black"
          }`}
        >
          Checkout
        </button>
      </div>

    </div>
  );
}

export default Cart;