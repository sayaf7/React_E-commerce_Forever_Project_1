import React from 'react';
import Exchange from '../../assets/Image/exchange_icon.png';
import Return from '../../assets/Image/quality_icon.png';
import Supports from '../../assets/Image/support_img.png';

function Support() {
  const supportItems = [
    {
      img: Exchange,
      title: "Easy Exchange Policy",
      desc: "We offer hassle-free exchange policy",
    },
    {
      img: Return,
      title: "7 Days Return Policy",
      desc: "We provide 7 days free return policy",
    },
    {
      img: Supports,
      title: "Best Customer Support",
      desc: "We provide 24/7 customer support",
    },
  ];

  return (
    <div className="w-full px-4 sm:px-8 lg:px-20 py-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
        {supportItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center text-center sm:text-left sm:flex-1">
            <img src={item.img} alt={item.title} className="mb-4 w-16 h-16 object-contain" />
            <h2 className="font-semibold text-lg mb-2">{item.title}</h2>
            <h3 className="text-[#555] text-sm">{item.desc}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Support;
