import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <div className='h-screen w-[340px]'>
  <div className='flex '>
    {/* Left menu */}
    <div className='mt-10'>
      <NavLink
          to="/add"
          className={({ isActive }) =>
           `flex border-2 h-10 w-60 ml-14 mt-5 text-center cursor-pointer pl-5 pt-1 font-semibold ${
           isActive ? "bg-[#f3f4f5]" :"bg-grey-50"
           }

            
           `
    }
       >
        Add items
      </NavLink>
      <NavLink 
       to="/list"
          className={({ isActive }) =>
           `flex border-2 h-10 w-60 ml-14 mt-5 text-center cursor-pointer pl-5 pt-1 font-semibold ${
           isActive ? "bg-[#f3f4f5]" :"bg-grey-50"
           }

            
           `
    }>
        List
      </NavLink>
      <NavLink
       to="/orders"
          className={({ isActive }) =>
           `flex border-2 h-10 w-60 ml-14 mt-5 text-center cursor-pointer pl-5 pt-1 font-semibold ${
           isActive ? "bg-[#f3f4f5]" :"bg-grey-50"
           }

            
           `
    }>
        Orders
      </NavLink>
    </div>

    {/* Vertical line */}
    <div className='border-l-2 border-gray-200 h-screen mx-6'></div>


  </div>
</div>
  );
}

export default Sidebar;
