import React, { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => {
        // IMPORTANT: adjust if API returns {orders: []}
        setOrders(data.orders || data);
      })
      .catch((err) => console.log(err));
  }, []);

  const deleteOrder = async (id) => {
    await fetch(`http://localhost:5000/api/orders/${id}`, {
      method: "DELETE",
    });

    setOrders((prev) => prev.filter((o) => o._id !== id));
  };

  if (!orders.length) {
    return (
      <div className="text-center mt-20 text-gray-500">
        No Orders Found
      </div>
    );
  }

  return (
    <div className="px-5 lg:px-20 py-10">

      <h2 className="text-3xl font-bold mb-8">MY ORDERS</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          className="border rounded-lg shadow-md p-5 mb-6 bg-white"
        >

          {/* TOP SECTION */}
          <div className="flex flex-col lg:flex-row justify-between gap-6">

            {/* ADDRESS */}
            <div className="space-y-1">
              <p className="font-semibold text-lg">
                {order.address?.fname} {order.address?.lname}
              </p>
              <p className="text-gray-600">
                📞 {order.address?.phone}
              </p>
              <p className="text-gray-600">
                🏠 {order.address?.street}
              </p>
            </div>

            {/* PAYMENT + TOTAL */}
            <div className="text-right">
              <p className="text-gray-600">
                Payment: {order.paymentMethod}
              </p>

              <p className="text-xl font-bold text-green-600">
                ₹{order.total || order.amount}
              </p>

              <button
                onClick={() => deleteOrder(order._id)}
                className="text-red-500 text-sm mt-2 hover:underline"
              >
                Delete Order
              </button>
            </div>

          </div>

          {/* ITEMS */}
          <div className="mt-5 space-y-4">

            {order.items?.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border-t pt-4"
              >

                {/* IMAGE FIX 🔥 */}
                <img
                  src={
                    Array.isArray(item.image)
                      ? item.image[0]
                      : item.image || "https://via.placeholder.com/80"
                  }
                  className="w-20 h-20 object-cover rounded-md border"
                  alt={item.name}
                />

                {/* DETAILS */}
                <div className="flex-1">

                  <p className="font-semibold text-lg">
                    {item.name}
                  </p>

                  <p className="text-gray-600 text-sm">
                    Qty: {item.quantity} | Size: {item.size}
                  </p>

                </div>

                {/* PRICE */}
                <div className="font-bold text-black">
                  ₹{item.price * item.quantity}
                </div>

              </div>
            ))}

          </div>

        </div>
      ))}
    </div>
  );
}

export default Orders;