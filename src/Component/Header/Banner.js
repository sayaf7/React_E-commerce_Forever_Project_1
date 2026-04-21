import React from 'react';
import RightImage from '../../assets/Image/header_img.png';

function Banner() {
  return (
    <div className="border-2 mx-4 sm:mx-10 lg:mx-20 ">

      <div className="flex flex-col lg:flex-row items-center justify-between">

        {/* TEXT SECTION */}
        <div className="w-full lg:w-1/2 px-6 lg:px-12 py-10 text-center lg:text-left">
          
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
            <div className="h-[2px] w-[50px] bg-[#333]"></div>
            <h2 className="text-[#333]">OUR BESTSELLERS</h2>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-serif text-[#333] mb-6">
            Latest Arrivals
          </h1>

          <div className="flex items-center justify-center lg:justify-start gap-2 cursor-pointer group">
            <span className="text-[#333]">SHOP NOW</span>
            <div className="h-[1px] w-[40px] bg-[#333] transition-all duration-300 group-hover:w-[60px]"></div>
          </div>

        </div>

        {/* IMAGE SECTION */}
        <div className="w-full lg:w-1/2">
          <img
            src={RightImage}
            alt="Banner"
            className="w-full h-auto object-cover"
          />
        </div>

      </div>

    </div>
  );
}

export default Banner;