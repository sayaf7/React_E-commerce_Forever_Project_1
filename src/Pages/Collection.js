import React, { useContext, useState } from 'react';
import Line from '../assets/Image/Line 2.png';
import Drop from '../assets/Image/dropdown_icon.png';
import { shopContext } from '../Component/Context/ShopContext';
import { NavLink } from 'react-router-dom';

function Contact() {
  const { products } = useContext(shopContext);

  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedType, setSelectedType] = useState([]);
  const [sortOption, setSortOption] = useState("relevant");

  const handleCategory = (value) => {
    setSelectedCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleType = (value) => {
    setSelectedType((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  let filteredProducts = products.filter((item) => {
    const categoryMatch =
      selectedCategory.length === 0 ||
      selectedCategory.includes(item.category);

    const typeMatch =
      selectedType.length === 0 ||
      selectedType.includes(item.subCategory);

    return categoryMatch && typeMatch;
  });

  if (sortOption === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className='flex flex-col lg:flex-row ml-[70px] mr-[150px]'>

      {/* FILTERS */}
      <div className='w-full lg:w-[400px] px-5 mt-10 lg:mt-[110px]'>
        <h2 className='text-[25px] text-[#555] mb-4'>FILTERS</h2>

        {/* CATEGORY */}
        <div className='border w-full sm:w-[310px] p-4 mb-5'>
          <h3 className='mb-3'>CATEGORIES</h3>

          {["Men", "Women", "Kids"].map((cat) => (
            <label key={cat} className="flex items-center space-x-3 mb-3">
              <input
                type="checkbox"
                checked={selectedCategory.includes(cat)}
                onChange={() => handleCategory(cat)}
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>

        {/* TYPE */}
        <div className='border w-full sm:w-[310px] p-4'>
          <h3 className='mb-3'>TYPE</h3>

          {[
            { label: "Topwear", value: "Top" },
            { label: "Bottomwear", value: "Bottom" },
            { label: "Winterwear", value: "Winter" }
          ].map((type) => (
            <label key={type.value} className="flex items-center space-x-3 mb-3">
              <input
                type="checkbox"
                checked={selectedType.includes(type.value)}
                onChange={() => handleType(type.value)}
              />
              <span>{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* PRODUCTS */}
      <div className='flex-1 px-4 lg:px-0'>

        {/* HEADER */}
        <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between mt-10 lg:mt-[90px]'>

          <div className='flex items-center'>
            <h2 className='text-[28px] lg:text-[35px] text-[#555]'>ALL</h2>
            <h2 className='text-[28px] lg:text-[35px] font-semibold ml-2'>COLLECTIONS</h2>
          </div>

          {/* SORT */}
          <div className='flex border w-full lg:w-[270px] h-[45px] mt-4 lg:mt-0 items-center px-2'>
            <select
              className="w-full outline-none bg-transparent"
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="relevant">Sort by: Relevant</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
            <img src={Drop} className='h-[10px] w-[20px]' alt="dropdown" />
          </div>

        </div>

        {/* GRID */}
        <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6 mb-[100px]'>

          {filteredProducts.map((item, index) => (
            <div key={index}>

              {/* ✅ FIXED LINK */}
              <NavLink to={`/product/${item._id || index}`}>

                <img
                  src={item.image?.[0] || item.image}
                  alt="product"
                  className="w-full h-[250px] object-cover"
                />

                <div className='mt-2 font-medium'>{item.name}</div>
                <div className='mt-1 text-gray-600'>${item.price}</div>

              </NavLink>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Contact;
















// import React, { useContext, useState } from 'react';
// import Line from '../assets/Image/Line 2.png';
// import Drop from '../assets/Image/dropdown_icon.png';
// import { shopContext } from '../Component/Context/ShopContext';
// import { NavLink } from 'react-router-dom';

// function Contact() {
//   const { products } = useContext(shopContext);

//   const [selectedCategory, setSelectedCategory] = useState([]);
//   const [selectedType, setSelectedType] = useState([]);
//   const [sortOption, setSortOption] = useState("relevant");

//   const handleCategory = (value) => {
//     setSelectedCategory((prev) =>
//       prev.includes(value)
//         ? prev.filter((item) => item !== value)
//         : [...prev, value]
//     );
//   };

//   const handleType = (value) => {
//     setSelectedType((prev) =>
//       prev.includes(value)
//         ? prev.filter((item) => item !== value)
//         : [...prev, value]
//     );
//   };

//   let filteredProducts = products.filter((item) => {
//     const categoryMatch =
//       selectedCategory.length === 0 ||
//       selectedCategory.includes(item.category);

//     const typeMatch =
//       selectedType.length === 0 ||
//       selectedType.includes(item.subCategory);

//     return categoryMatch && typeMatch;
//   });

//   if (sortOption === "low") {
//     filteredProducts.sort((a, b) => a.price - b.price);
//   } else if (sortOption === "high") {
//     filteredProducts.sort((a, b) => b.price - a.price);
//   }

//   return (
//     <div className='flex flex-col lg:flex-row ml-[70px] mr-[150px]'>

//       {/* FILTERS */}
//       <div className='w-full lg:w-[400px] px-5 mt-10 lg:mt-[110px]'>
//         <h2 className='text-[25px] text-[#555] mb-4'>FILTERS</h2>

//         {/* CATEGORY */}
//         <div className='border w-full sm:w-[310px] p-4 mb-5'>
//           <h3 className='mb-3'>CATEGORIES</h3>

//           {["Men", "Women", "Kids"].map((cat) => (
//             <label key={cat} className="flex items-center space-x-3 mb-3">
//               <input
//                 type="checkbox"
//                 checked={selectedCategory.includes(cat)}
//                 onChange={() => handleCategory(cat)}
//               />
//               <span>{cat}</span>
//             </label>
//           ))}
//         </div>

//         {/* TYPE */}
//         <div className='border w-full sm:w-[310px] p-4'>
//           <h3 className='mb-3'>TYPE</h3>

//           {[
//             { label: "Topwear", value: "Top" },
//             { label: "Bottomwear", value: "Bottom" },
//             { label: "Winterwear", value: "Winter" }
//           ].map((type) => (
//             <label key={type.value} className="flex items-center space-x-3 mb-3 ">
//               <input
//                 type="checkbox"
//                 checked={selectedType.includes(type.value)}
//                 onChange={() => handleType(type.value)}
//               />
//               <span>{type.label}</span>
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* PRODUCTS */}
//       <div className='flex-1 px-4 lg:px-0'>

//         {/* HEADER */}
//         <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between mt-10 lg:mt-[90px]'>

//           <div className='flex items-center'>
//             <h2 className='text-[28px] lg:text-[35px] text-[#555]'>ALL</h2>
//             <h2 className='text-[28px] lg:text-[35px] font-semibold ml-2'>COLLECTIONS</h2>
//             <div className="h-[2px] w-[30px] bg-[#555] mt-4 ml-2"></div>
//           </div>

//           {/* SORT */}
//           <div className='flex border w-full lg:w-[270px] h-[45px] mt-4 lg:mt-0 items-center px-2'>
//             <select
//               className="w-full outline-none bg-transparent"
//               onChange={(e) => setSortOption(e.target.value)}
//             >
//               <option value="relevant">Sort by: Relevant</option>
//               <option value="low">Price: Low to High</option>
//               <option value="high">Price: High to Low</option>
//             </select>
//             <img src={Drop} className='h-[10px] w-[20px] ml-2' alt="dropdown" />
//           </div>

//         </div>

//         {/* GRID */}
//         <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6 mb-[100px]'>

//           {filteredProducts.map((item, index) => (
//             <div key={index}>

//               <NavLink to={`/product/${item._id || index}`}>

//                 {/* ✅ IMAGE SIZE KEPT SAME (NO CHANGE) */}
//                 <img
//                   src={item.image?.[0] || "https://via.placeholder.com/150"}
//                   alt="product"
//                   className="w-full h-[330px] object-cover"
//                 />

//                 <div className='mt-2 font-medium'>{item.name}</div>
//                 <div className='mt-1 text-gray-600'>${item.price}</div>

//               </NavLink>

//             </div>
//           ))}

//         </div>

//       </div>
//     </div>
//   );
// }

// export default Contact;