import React from 'react';

function Filters() {
  return (
    <div>
        <div className='ml-[80px]'>
            <h2 className='text-[25px] text-[#555]'>FILTERS</h2>
            <div className='border-[1px] border-solid w-[310px] h-[169px]'>
              <div className='ml-[25px] mt-[10px]'>
                <h3>CATEGORIES</h3>
                <label class="flex items-center space-x-3 mb-3 mt-[20px]">
                    <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded" />
                    <span class="text-gray-700">Men</span>
                </label>
                <label class="flex items-center space-x-3 mb-3">
                    <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded" />
                    <span class="text-gray-700">Women</span>
                </label>
                <label class="flex items-center space-x-3 mb-3">
                    <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded" />
                    <span class="text-gray-700">Kids</span>
                </label>
              </div>
            </div>

            <div className='border-[1px] border-solid w-[310px] h-[169px] mt-[20px]'>
              <div className='ml-[25px] mt-[10px]'>
                <h3>TYPE</h3>
                <label class="flex items-center space-x-3 mb-3 mt-[20px]">
                    <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded" />
                    <span class="text-gray-700">Topwear</span>
                </label>
                <label class="flex items-center space-x-3 mb-3">
                    <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded" />
                    <span class="text-gray-700">Bottomwear</span>
                </label>
                <label class="flex items-center space-x-3 mb-3">
                    <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded" />
                    <span class="text-gray-700">Winterwearz</span>
                </label>
              </div>
            </div>
        </div>
      
    </div>
  );
}

export default Filters;
