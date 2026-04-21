import React, { useContext, useState } from "react";
import Line from "../assets/Image/Line 2.png";
import Stripe from "../assets/Image/stripe.png";
import Razorpay from "../assets/Image/razorpay.png";
import { CartContext } from "../Component/Context/CartContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Delivery() {
  const { cartItems, setCartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const [selected, setSelected] = useState("cod");

  const [address, setAddress] = useState({
    fname: "",
    lname: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = cartItems.length > 0 ? 10 : 0;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  // ✅ FIXED ORDER FUNCTION (IMPORTANT)
  const placeOrder = async () => {
    if (!address.fname || !address.phone) {
      toast.error("Please fill delivery details");
      return;
    }

    const orderData = {
      address,
      paymentMethod: selected,
      total,
      items: cartItems,
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      await res.json();

      // clear cart
      setCartItems([]);
      localStorage.removeItem("cart");

      toast.success("Order placed successfully 🚀");

      navigate("/orders");

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="w-full px-4 lg:px-20">

      {/* TOP LINE */}
      <div className="my-6">
        <img src={Line} className="w-full" />
      </div>

      <div className="flex flex-col lg:flex-row gap-10">

        {/* LEFT SIDE FORM */}
        <div className="flex-1">

          <div className="text-[28px] flex">
            <h2 className="text-[#555]">DELIVERY</h2>
            <h2 className="font-semibold ml-2">INFORMATION</h2>
          </div>

          <form className="mt-6 space-y-3">

            <div className="flex gap-2">
              <input name="fname" onChange={handleChange}
                placeholder="First name"
                className="border pl-3 h-10 w-1/2 rounded-md" />

              <input name="lname" onChange={handleChange}
                placeholder="Last name"
                className="border pl-3 h-10 w-1/2 rounded-md" />
            </div>

            <input name="email" onChange={handleChange}
              placeholder="Email"
              className="border pl-3 h-10 w-full rounded-md" />

            <input name="street" onChange={handleChange}
              placeholder="Street"
              className="border pl-3 h-10 w-full rounded-md" />

            <div className="flex gap-2">
              <input name="city" onChange={handleChange}
                placeholder="City"
                className="border pl-3 h-10 w-1/2 rounded-md" />

              <input name="state" onChange={handleChange}
                placeholder="State"
                className="border pl-3 h-10 w-1/2 rounded-md" />
            </div>

            <div className="flex gap-2">
              <input name="zip" onChange={handleChange}
                placeholder="Zip"
                className="border pl-3 h-10 w-1/2 rounded-md" />

              <input name="country" onChange={handleChange}
                placeholder="Country"
                className="border pl-3 h-10 w-1/2 rounded-md" />
            </div>

            <input name="phone" onChange={handleChange}
              placeholder="Phone"
              className="border pl-3 h-10 w-full rounded-md" />

          </form>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1">

          <h2 className="text-[28px] font-semibold mb-4">
            CART TOTALS
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <img src={Line} />

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <img src={Line} />

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

          </div>

          {/* PAYMENT */}
          <h2 className="mt-10 text-[20px] font-semibold">
            PAYMENT METHOD
          </h2>

          <div className="mt-4 space-y-3">

            <label className="flex items-center gap-2">
              <input type="radio"
                checked={selected === "stripe"}
                onChange={() => setSelected("stripe")} />
              <img src={Stripe} className="w-20" />
            </label>

            <label className="flex items-center gap-2">
              <input type="radio"
                checked={selected === "razorpay"}
                onChange={() => setSelected("razorpay")} />
              <img src={Razorpay} className="w-20" />
            </label>

            <label className="flex items-center gap-2">
              <input type="radio"
                checked={selected === "cod"}
                onChange={() => setSelected("cod")} />
              <span>CASH ON DELIVERY</span>
            </label>

          </div>

          {/* BUTTON */}
          <button
            onClick={placeOrder}
            type="button"
            className="mt-8 bg-black text-white w-full h-12"
          >
            Place Order
          </button>

        </div>
      </div>
    </div>
  );
}

export default Delivery;