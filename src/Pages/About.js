import React from 'react';
import Line from '../assets/Image/Line 2.png'
import abountI from '../assets/Image/about_img.png'
import Subscribe from '../Component/Header/Subscribe';

function Contact() {
  return (
    <div className='mb-[300px]'>
      <div>
              <div className=' ml-[80px] mr-[70px]'>
                          <img src={Line} />
              </div>
      </div>
      <div className='flex items-ceter justify-center mt-[30px] ml-[40px]'>
        <h2 className='text-[30px] text-[#555]'>ABOUT</h2>
        <h2 className='text-[30px] ml-[10px] font-semibold'>US</h2>
        <div className="h-[2px] w-[37px] bg-[#555] mt-[30px] ml-[10px] "></div>
      </div>
      <div className='flex'>
        <img src={abountI} className='h-[657px] w-[646px] ml-[80px] mt-[50px]'/>
        <div className='mt-[150px] ml-[110px] text-[#555]'>
          <h2 className='font-family: var(--font-sans) leading-[180%]' >Forever was born out of a passion for innovation and a desire to revolutionize the way<br />
          people shop online. Our journey began with a simple idea: to provide a platform where<br />
          customers can easily discover, explore, and purchase a wide range of products from<br />
          the comfort of their homes.</h2>

          <h2 className='font-family: var(--font-sans) leading-[180%] mt-[30px]' >Since our inception, we've worked tirelessly to curate a diverse selection of high-<br/>
          quality products that cater to every taste and preference. From fashion and beauty to<br/>
          electronics and home essentials, we offer an extensive collection sourced from trusted<br/>
          brands and suppliers.</h2>

           <h2 className='font-family: var(--font-sans) leading-[180%] mt-[30px] font-[700]' >
            Our Mission
           </h2>

           <h2 className='font-family: var(--font-sans) leading-[180%] mt-[30px]' >Our mission at Forever is to empower customers with choice, convenience, and<br/>
            confidence. We're dedicated to providing a seamless shopping experience that exceeds<br/>
            expectations, from browsing and ordering to delivery and beyond.</h2>
          
         </div>
      </div>
      <div className=''>
        <div className='flex mt-[80px] ml-[82px]'>
          <h2 className='text-[30px] text-[#555]'>WHY</h2>
          <h2 className='text-[30px] ml-[10px] font-semibold'>CHOOSE US</h2>
          <div className="h-[2px] w-[37px] bg-[#555] mt-[24px] ml-[10px] "></div>
        </div>

        <div className='mb-[300px]'>
          <div className='border-[2px] border-solid h-[300px] w-[1400px] mt-[30px] ml-[82px]'></div>
          <div className='border-[2px] border-solid h-[300px] w-[467px] -mt-[300px] ml-[560px]'></div>
          <h2 className='font-family: var(--font-sans) leading-[100%] -mt-[200px] ml-[150px] font-[600] text-[background: rgba(42, 42, 42, 1);]' >
            Quality Assurance:
           </h2>
           <h2 className='font-family: var(--font-sans) leading-[180%] mt-[30px] ml-[150px] text-[#555]'>
            We meticulously select and vet each<br/>
            product to ensure it meets our<br/>
            stringent quality standards.
           </h2>


           <h2 className='font-family: var(--font-sans) leading-[100%] -mt-[130px] ml-[650px] font-[600] text-[background: rgba(42, 42, 42, 1);]' >
            Convenience: 
           </h2>
           <h2 className='font-family: var(--font-sans) leading-[180%] mt-[30px] ml-[650px] text-[#555]'>
            With our user-friendly interface and<br/>
            hassle-free ordering process, shopping<br/>
            has never been easier.
           </h2>


           <h2 className='font-family: var(--font-sans) leading-[100%] -mt-[130px] ml-[1100px] font-[600] text-[background: rgba(42, 42, 42, 1);]' >
            Exceptional Customer Service:
           </h2>

           <h2 className='font-family: var(--font-sans) leading-[180%] mt-[30px] ml-[1100px] text-[#555]'>
            Our team of dedicated professionals<br/>
            is here to assist you the way, ensuring your<br/>
            satisfaction is our top priority.
           </h2>
        </div>
        <Subscribe/>


      </div>
    </div>
    
  );
}

export default Contact;