
import React from 'react';
import ContactImage from '../assets/Image/contact_img.png'
import Subscribe from '../Component/Header/Subscribe';
import Line from '../assets/Image/Line 2.png'

function Contact() {
  return (
    <div>
      <div className='ml-[80px] mr-[70px]'>
                                <img src={Line} />
                    </div>
    <div className='mb-[200px]'>
      <div className='flex items-ceter justify-center mt-[30px] ml-[40px]'>
        <h2 className='text-[30px] text-[#555]'>CONTACT</h2>
        <h2 className='text-[30px] ml-[10px] font-semibold'>US</h2>
        <div className="h-[2px] w-[37px] bg-[#555] mt-[23px] ml-[10px] "></div>
      </div>
      <div className='flex'>
        <img src={ContactImage} className='h-[598px] w-[598px] ml-[200px] mt-[50px]' />
        <h2 className='font-family: var(--font-sans) text-[24px] leading-[100%] font-[600] text-[#555] mt-[110px] ml-[50px]'>
        OUR STORE
        </h2>
        <h2 className='text-[16px]  leading-[180%] text-[#555] mt-[175px] -ml-[125px]'>54709 Willms Station</h2>
        <h2 className='text-[16px]  leading-[180%] text-[#555] mt-[200px] -ml-[148px]'>Suite 350, Washington, USA</h2>
        
        <h2 className='text-[16px]  leading-[180%] text-[#555] mt-[265px] -ml-[193px]'>Tel: (415) 555‑0132</h2>
        <h2 className='text-[16px]  leading-[180%] text-[#555] mt-[295px] -ml-[133px]'>Email: greatstackdev@gmail.com</h2>
        
        <h2 className='font-family: var(--font-sans) text-[24px] leading-[100%] font-[600] text-[#555] mt-[370px] -ml-[233px]'>
        CAREERS AT FOREVER
        </h2>
        <h2 className='text-[16px]  leading-[180%] text-[#555] mt-[430px] -ml-[236px]'>Learn more about our teams and job openings.</h2>

        <button className='border-[2px] border-solid h-[50px] w-[130px] mt-[510px] -ml-[330px]'>Explore Jobs</button>
      </div>
      </div>
      <Subscribe />

      
    </div>
  );
}

export default Contact;