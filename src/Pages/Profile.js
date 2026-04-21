import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5000/user/getuser",
          {},
          {
            headers: {
              token,
            },
          }
        );

        if (res.data.success) {
          setUser(res.data.user);
        }
      } catch (error) {
        console.log(error);
      }
    };

    if (token) {
      fetchUser();
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2>Loading profile...</h2>
      </div>
    );
  }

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

export default Profile;