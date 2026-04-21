import React from "react";
import Logo from "../assent/image/logo.png";

function Header({ setToken }) {
  const handleLogout = () => {
    // Remove token from localStorage
    localStorage.removeItem("token");

    // Update state in App.js to trigger login page
    setToken("");
  };

  return (
    <div>
      <div className="flex justify-between items-center h-20 px-6 bg-white shadow-md">
        {/* Left side (Logo) */}
        <div className="flex items-center gap-4">
          <img src={Logo} alt="Logo" className="h-15 w-[180px]" />
        </div>

        {/* Right side (Logout Button) */}
        <button
          onClick={handleLogout}
          className="border rounded-md h-10 w-[100px] bg-red-600 text-white hover:bg-red-700 transition-colors"
        >
          Log Out
        </button>
      </div>

      {/* Horizontal line */}
      <hr className="border-t border-gray-300" />
    </div>
  );
}

export default Header;