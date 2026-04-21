import React from 'react';

function Subscribe() {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-20 py-16 bg-gray-50">
      
      {/* Title */}
      <div className="flex flex-col items-center text-center mb-6">
        <h2 className="font-medium text-2xl sm:text-3xl text-[#333] mb-2">
          Subscribe now & get 20% off
        </h2>
        <h3 className="text-[#555] text-sm sm:text-base">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </h3>
      </div>

      {/* Combined Input + Button */}
      <form className="flex w-full max-w-xl mx-auto">
        {/* Input */}
        <input
          type="email"
          placeholder="Enter your email id"
          className="flex-1 px-4 py-3  border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
        />
        {/* Button */}
        <button
          type="submit"
          className="bg-black text-white px-6 py-3  hover:bg-gray-900 transition-colors"
        >
          SUBSCRIBE
        </button>
      </form>
    </div>
  );
}

export default Subscribe;