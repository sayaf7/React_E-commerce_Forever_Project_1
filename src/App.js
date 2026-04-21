import "./App.css";
import { useState, useEffect } from "react";

import { Routes, Route } from "react-router-dom"; // no BrowserRouter here
import AdminLogin from "./Components/AdminLogin";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import Add from "./page/Additems";
import List from "./page/List";
import Orders from "./page/Orders";
import { ToastContainer } from "react-toastify";

export const backend_url = process.env.REACT_APP_BACKEND_URL;

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);

  return (
    <>
      <ToastContainer />
      {token === "" ? (
        <AdminLogin setToken={setToken} />
      ) : (
        <>
          <Header setToken={setToken} />
          <div className="flex">
            <Sidebar />
            <div className="flex-1 p-4">
              <Routes>
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<Orders token={token} />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default App;