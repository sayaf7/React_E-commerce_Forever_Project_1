import React from 'react';
import HeaderImage from "../../assets/Image/logo (2).png";
import Line from '../../assets/Image/Line 2.png';

function End() {
  return (
    <div className="w-full bg-gray-50 px-4 sm:px-8 lg:px-20 py-12">
      
      {/* Top Footer: Logo + Company + Contact */}
      <div className="flex flex-col lg:flex-row lg:justify-between gap-12">

        {/* Logo & Description */}
        <div className="flex-1 text-center lg:text-left">
          <img src={HeaderImage} alt="logo" className="w-[166px] h-[47px] mx-auto lg:mx-0" />
          <p className="mt-6 text-[#555] text-sm sm:text-base leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>

        {/* Company Links */}
        <div className="flex-1 text-center lg:text-left">
          {/* Desktop title */}
          <h2 className="font-semibold text-lg sm:text-xl text-[#555] hidden sm:block">COMPANY</h2>

          {/* Links */}
          <div className="mt-4 sm:mt-6 text-[#555] flex flex-wrap justify-center lg:justify-start gap-2 sm:flex-col sm:gap-0 sm:space-y-2">
            {/* Mobile: add separators */}
            <h3 className="cursor-pointer hover:text-black after:content-['|'] last:after:content-[''] sm:after:content-['']">Home</h3>
            <h3 className="cursor-pointer hover:text-black after:content-['|'] last:after:content-[''] sm:after:content-['']">About us</h3>
            <h3 className="cursor-pointer hover:text-black after:content-['|'] last:after:content-[''] sm:after:content-['']">Delivery</h3>
            <h3 className="cursor-pointer hover:text-black sm:after:content-['']">Privacy policy</h3>
          </div>
        </div>

        {/* Get in Touch */}
        <div className="flex-1 text-center lg:text-left">
          {/* Desktop title */}
          <h2 className="font-semibold text-lg sm:text-xl text-[#555] hidden sm:block">GET IN TOUCH</h2>

          {/* Contact info */}
          <div className="mt-4 sm:mt-6 text-[#555] flex flex-wrap justify-center lg:justify-start gap-2 sm:flex-col sm:gap-0 sm:space-y-2">
            <h3 className="after:content-['|'] last:after:content-[''] sm:after:content-['']">+1-212-456-7890</h3>
            <h3>greatstackdev@gmail.com</h3>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="mt-12">
        <img src={Line} className="w-full" alt="divider" />
        <h2 className="mt-6 text-center text-[#555] text-sm sm:text-base">
          Copyright 2024 © GreatStack.dev - All Right Reserved.
        </h2>
      </div>

    </div>
  );
}

export default End;