import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { shopContext } from '../Context/ShopContext';

function FeaturedCollection({ title1, title2, mobileLimit, desktopLimit, hideDescription }) {

  const { products } = useContext(shopContext);

  const mobileItems = products.slice(0, mobileLimit);
  const desktopItems = products.slice(0, desktopLimit);

  return (
    <div className="w-full px-4 sm:px-8 lg:px-20 py-8">

      {/* TITLE */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <h2 className="text-2xl sm:text-3xl text-[#555]">{title1}</h2>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#555]">{title2}</h2>
        <div className="h-[2px] w-9 bg-[#555]"></div>
      </div>

      {/* DESCRIPTION */}
      {!hideDescription && (
        <p className="text-center text-sm sm:text-base text-[#555] mb-8 px-2 sm:px-20">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      )}

      {/* MOBILE */}
      <div className="grid grid-cols-2 gap-4 sm:hidden">
        {mobileItems.map((item) => (
          <NavLink
            key={item._id}
            to={`/product/${item._id}`}   // ✅ FIXED
            className="flex flex-col items-center text-center"
          >
            <img
              src={item.image?.[0]}        // ✅ FIXED
              alt={item.name}
              className="w-full h-auto object-cover"
            />

            <div className="mt-2 text-sm text-[#333] font-medium">
              {item.name}
            </div>
            <div className="text-sm text-[#333]">
              ${item.price}
            </div>
          </NavLink>
        ))}
      </div>

      {/* DESKTOP */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {desktopItems.map((item) => (
          <NavLink
            key={item._id}
            to={`/product/${item._id}`}   // ✅ FIXED
            className="flex flex-col items-center text-center"
          >
            <img
              src={item.image?.[0]}        // ✅ FIXED
              alt={item.name}
              className="w-full h-auto object-cover"
            />

            <div className="mt-2 text-sm sm:text-base text-[#333] font-medium">
              {item.name}
            </div>
            <div className="text-sm sm:text-base text-[#333]">
              ${item.price}
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default FeaturedCollection;