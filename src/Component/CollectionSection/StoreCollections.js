import React from 'react';
import CollectionSec1 from '../../assets/Image/image1.png';
import CollectionSec2 from '../../assets/Image/image2.png';
import CollectionSec3 from '../../assets/Image/image3.png';
import CollectionSec4 from '../../assets/Image/image4.png';
import CollectionSec5 from '../../assets/Image/image5.png';
import CollectionSec6 from '../../assets/Image/image6.png';
import CollectionSec7 from '../../assets/Image/image7.png';
import CollectionSec8 from '../../assets/Image/image8.png';
import CollectionSec9 from '../../assets/Image/image9.png';
import CollectionSec10 from '../../assets/Image/image10.png';

function FeaturedCollection({ title1, title2, mobileLimit, desktopLimit, hideDescription }) {

  const Letest = [
    { Collection: CollectionSec1, CTitle: "Women Round Neck Cotton Top", CPrice: '$149' },
    { Collection: CollectionSec2, CTitle: "Women Round Neck Cotton Top", CPrice: '$149' },
    { Collection: CollectionSec3, CTitle: "Men Round Neck Pure Cotton T-shirt", CPrice: '$149' },
    { Collection: CollectionSec4, CTitle: "Men Round Neck Pure Cotton T-shirt", CPrice: '$149' },
    { Collection: CollectionSec5, CTitle: "Men Round Neck Pure Cotton T-shirt", CPrice: '$149' },
    { Collection: CollectionSec6, CTitle: "Men Printed Plain Cotton Shirt", CPrice: '$149' },
    { Collection: CollectionSec7, CTitle: "Women Round Neck Cotton Top", CPrice: '$149' },
    { Collection: CollectionSec8, CTitle: "Men Round Neck Pure Cotton T-shirt", CPrice: '$149' },
    { Collection: CollectionSec9, CTitle: "Men Round Neck Pure Cotton T-shirt", CPrice: '$149' },
    { Collection: CollectionSec10, CTitle: "Men Round Neck Pure Cotton T-shirt", CPrice: '$149' }
  ];

  const mobileItems = Letest.slice(0, mobileLimit);
  const desktopItems = Letest.slice(0, desktopLimit);

  return (
    <div className="w-full px-4 sm:px-8 lg:px-20 py-8">

      {/* Title */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
        <h2 className="text-2xl sm:text-3xl text-[#555]">{title1}</h2>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#555]">{title2}</h2>
        <div className="h-[2px] w-9 bg-[#555]"></div>
      </div>

      {/* Description */}
      {!hideDescription && (
        <p className="text-center text-sm sm:text-base text-[#555] mb-8 px-2 sm:px-20">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      )}

      {/* Mobile Grid */}
      <div className="grid grid-cols-2 gap-4 sm:hidden">
        {mobileItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center text-center">

            {/* Image Wrapper */}
            <div className="flex justify-center">
              <img
                src={item.Collection}
                alt={item.CTitle}
                className="w-[260px] h-[300px] object-cover rounded-lg"
              />
            </div>

            {/* Title */}
            <div className="mt-2 text-sm text-[#333] font-medium">
              {item.CTitle}
            </div>

            {/* Price */}
            <div className="text-sm text-[#333]">
              {item.CPrice}
            </div>

          </div>
        ))}
      </div>

      {/* Desktop Grid */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {desktopItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center text-center">

            {/* Image Wrapper */}
            <div className="flex justify-center">
              <img
                src={item.Collection}
                alt={item.CTitle}
                className="w-[260px] h-[300px] object-cover rounded-lg"
              />
            </div>

            {/* Title */}
            <div className="mt-2 text-sm sm:text-base text-[#333] font-medium">
              {item.CTitle}
            </div>

            {/* Price */}
            <div className="text-sm sm:text-base text-[#333]">
              {item.CPrice}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default FeaturedCollection;