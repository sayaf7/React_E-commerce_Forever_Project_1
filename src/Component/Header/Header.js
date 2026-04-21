import React, { useState, useContext, useEffect } from "react";
import { CartContext } from "../Context/CartContext";
import HeaderImage from "../../assets/Image/logo (2).png";
import HRightImage1 from "../../assets/Image/search icon.png";
import HRightImage2 from "../../assets/Image/profile-icon.png";
import HRightImage3 from "../../assets/Image/Vector.png";
import MenuImage from "../../assets/Image/menu_icon.png";
import { NavLink } from "react-router-dom";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { cartItems } = useContext(CartContext);

  const cartCount = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  const navItem = [
    { id: 1, name: "HOME", value: "/" },
    { id: 2, name: "COLLECTION", value: "/collection" },
    { id: 3, name: "ABOUT", value: "/about" },
    { id: 4, name: "CONTACT", value: "/contact" },
  ];

  // close dropdown on outside click
  useEffect(() => {
    const handleClick = () => setProfileOpen(false);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <header className="w-full bg-white shadow-md py-4 px-4 sm:px-8 lg:px-20 flex items-center justify-between relative">

      {/* LOGO */}
      <NavLink to="/">
        <img src={HeaderImage} alt="logo" className="h-[40px] sm:h-[47px]" />
      </NavLink>

      {/* MOBILE ICONS */}
      <div className="flex items-center gap-5 md:hidden">

        <NavLink to="/search">
          <img src={HRightImage1} className="h-6 w-6" />
        </NavLink>

        {/* PROFILE MOBILE */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setProfileOpen(!profileOpen);
            }}
          >
            <img src={HRightImage2} className="h-6 w-6" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md z-50">
              <NavLink
                to="/orders"
                className="block px-4 py-2 hover:bg-gray-100"
                onClick={() => setProfileOpen(false)}
              >
                My Orders
              </NavLink>

              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/login";
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* CART */}
        <NavLink to="/cart">
          <div className="relative">
            <img src={HRightImage3} className="h-6 w-6" />

            {cartCount > 0 && (
              <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </div>
            )}
          </div>
        </NavLink>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <img src={MenuImage} className="h-6 w-6 ml-4" />
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="absolute top-full right-0 w-48 bg-white shadow-lg py-4 flex flex-col z-50">
          {navItem.map((item) => (
            <NavLink
              key={item.id}
              to={item.value}
              onClick={() => setIsMenuOpen(false)}
              className="px-4 py-2 hover:bg-gray-100"
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      )}

      {/* DESKTOP */}
      <div className="hidden md:flex flex-1 items-center justify-between">

        {/* NAV LINKS */}
        <nav className="flex gap-10 justify-center flex-1">
          {navItem.map((item) => (
            <NavLink key={item.id} to={item.value}>
              {({ isActive }) => (
                <div className="flex flex-col items-center">
                  <h4 className={isActive ? "font-semibold" : ""}>
                    {item.name}
                  </h4>
                  {isActive && (
                    <div className="h-[2px] w-[50px] bg-black mt-1"></div>
                  )}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ADMIN BUTTON */}
        <a href="http://localhost:3001">
          <button className="bg-gray-100 px-4 py-1 rounded-xl">
            Admin Panel
          </button>
        </a>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-6">

          <NavLink to="/search">
            <img src={HRightImage1} className="h-6 w-6" />
          </NavLink>

          {/* PROFILE DESKTOP */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setProfileOpen(!profileOpen);
              }}
            >
              <img src={HRightImage2} className="h-6 w-6" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md z-50">

                <NavLink
                  to="/orders"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={() => setProfileOpen(false)}
                >
                  My Orders
                </NavLink>

                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                >
                  Logout
                </button>

              </div>
            )}
          </div>

          {/* CART */}
          <NavLink to="/cart">
            <div className="relative">
              <img src={HRightImage3} className="h-6 w-6" />

              {cartCount > 0 && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </div>
              )}
            </div>
          </NavLink>

        </div>
      </div>
    </header>
  );
}

export default Header;