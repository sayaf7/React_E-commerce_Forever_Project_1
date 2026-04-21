import { createContext, useState, useEffect } from "react";

export const OrderContext = createContext();

function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // GET ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/orders");
      const data = await res.json();

      setOrders(data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  // CREATE ORDER
  const createOrder = async (orderData) => {
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      setOrders((prev) => [data, ...prev]);
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE ORDER
  const deleteOrder = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "DELETE",
      });

      setOrders((prev) => prev.filter((o) => o._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        fetchOrders,
        createOrder,
        deleteOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export default OrderProvider;