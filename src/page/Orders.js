import React, { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => {
        console.log("ORDERS:", data);
        setOrders(data.orders || data);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const deleteOrder = async (id) => {
    await fetch(`http://localhost:5000/api/orders/${id}`, {
      method: "DELETE",
    });

    setOrders((prev) => prev.filter((o) => o._id !== id));
  };

  if (loading) {
    return <div className="text-center mt-20">Loading...</div>;
  }

  if (!orders.length) {
    return (
      <div className="text-center mt-20 text-gray-500">
        No Orders Found
      </div>
    );
  }

  return (
    <div className="px-5 lg:px-20 py-10">

      <h2 className="text-3xl font-bold mb-8">ADMIN ORDERS</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          className="border rounded-lg shadow-md p-5 mb-6 bg-white"
        >

          {/* TOP */}
          <div className="flex justify-between">

            <div>
              <p className="font-semibold">
                {order.address?.name}
              </p>
              <p className="text-gray-500 text-sm">
                {order.address?.email}
              </p>
            </div>

            <div className="text-right">
              <p className="text-green-600 font-bold">
                ₹{order.amount || order.total}
              </p>

              <button
                onClick={() => deleteOrder(order._id)}
                className="text-red-500 text-sm"
              >
                Delete
              </button>
            </div>

          </div>

          {/* ITEMS */}
          <div className="mt-4">
            {order.items?.map((item, i) => (
              <div key={i} className="flex gap-4 border-t pt-3">

                <img
                  src={
                    Array.isArray(item.image)
                      ? item.image[0]
                      : item.image ||
                        "https://via.placeholder.com/80"
                  }
                  className="w-16 h-16 object-cover"
                />

                <div className="flex-1">
                  <p>{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity} | Size: {item.size}
                  </p>
                </div>

                <p className="font-bold">
                  ₹{item.price * item.quantity}
                </p>

              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
}

export default Orders;