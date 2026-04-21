import React, { useState, useEffect } from "react";
import Line from "../assets/Image/Line 2.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SignupLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const token = localStorage.getItem("token");

  // 🔥 FETCH USER FUNCTION
  const fetchUser = async (tokenValue) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/user/getuser",
        {},
        { headers: { token: tokenValue } }
      );

      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // 🔄 LOAD USER ON START + AFTER LOGIN
  useEffect(() => {
    if (token) {
      fetchUser(token);
    }
  }, [token]);

  // 🔐 LOGIN / SIGNUP
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const res = await axios.post(
          "http://localhost:5000/user/login",
          { email, password }
        );

        if (res.data.success) {
          localStorage.setItem("token", res.data.token);

          await fetchUser(res.data.token); // 🔥 IMPORTANT FIX

          navigate("/");
        } else {
          alert(res.data.message);
        }

      } else {
        const res = await axios.post(
          "http://localhost:5000/user/register",
          { name, email, password }
        );

        if (res.data.success) {
          localStorage.setItem("token", res.data.token);

          await fetchUser(res.data.token); // 🔥 IMPORTANT FIX

          navigate("/");
        } else {
          alert(res.data.message);
        }
      }

    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  // ==============================
  // 👤 PROFILE VIEW AFTER LOGIN
  // ==============================
  if (token && user) {
    return (
      <div className="flex justify-center items-center h-screen">

        <div className="bg-white shadow-lg p-6 w-96 text-center">

          <h2 className="text-2xl font-bold mb-4">Profile</h2>

          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>

          <button
            onClick={logout}
            className="mt-6 bg-red-500 text-white px-4 py-2 w-full"
          >
            Logout
          </button>

        </div>
      </div>
    );
  }

  // ==============================
  // 🔵 LOGIN / SIGNUP UI
  // ==============================
  return (
    <div>

      <div className='mt-[1px] ml-[80px] mr-[70px]'>
        <img src={Line} />
      </div>

      <div className='flex justify-center items-center'>
        <h2 className='text-center text-4xl font-normal text-[#414141] mt-36'>
          {isLogin ? "Login" : "Sign Up"}
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col justify-center items-center gap-6 mt-16 mb-[200px]"
      >

        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-96 h-12 border-2 border-[#333] pl-3"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-96 h-12 border-2 border-[#333] pl-3"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-96 h-12 border-2 border-[#333] pl-3"
          required
        />

        <button
          type="submit"
          className="w-[140px] h-12 bg-black text-white"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          className="text-sm text-gray-600"
        >
          {isLogin ? "Create Account" : "Already have account?"}
        </button>

      </form>
    </div>
  );
}

export default SignupLogin;