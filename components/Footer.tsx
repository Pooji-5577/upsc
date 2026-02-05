import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full relative overflow-hidden bg-white">
      {/* 1. Contact Section */}
      <div 
        className="w-full flex flex-col items-center justify-center pt-20 pb-16"
        style={{
          // Global positioning context reference
        }}
      >
        {/* Heading */}
        <h2 
          className="font-lora font-semibold text-center mb-8"
          style={{
            width: 'clamp(300px, 90vw, 1090px)',
            fontSize: 'clamp(2rem, 3.646vw, 70px)',
            lineHeight: '150%',
            letterSpacing: '0.01em',
            color: '#1C2E45',
          }}
        >
          Still in doubt? Reach out to us
        </h2>

        {/* Contact Button */}
        <button 
          className="flex items-center justify-center transition-transform hover:scale-105"
          style={{
            width: '230px',
            height: '56px',
            background: '#1C2E45',
            borderRadius: '10px',
          }}
        >
          <span 
            className="font-geist font-bold text-center"
            style={{
              fontSize: '24px',
              lineHeight: '110%',
              letterSpacing: '-0.015em',
              color: '#FFFFFF',
            }}
          >
            Contact Us
          </span>
        </button>
      </div>

      {/* 2. Main Footer - Full Width Dark Section */}
      <div 
        className="w-full flex justify-center items-start pt-[80px] pb-[80px]"
        style={{
          background: 'linear-gradient(93.39deg, #0E182D 10.35%, #1C2E45 95.5%)',
          minHeight: '446px',
        }}
      >
        <div className="w-full max-w-[1920px] px-8 md:px-16 flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0">
          
          {/* Logo Section */}
          <div className="flex-shrink-0">
            <div className="relative w-[171px] h-[137px]">
              <Image 
                src="/footer-logo.png" 
                alt="RiseWithJeet" 
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Links Container */}
          <div className="flex-grow flex flex-col md:flex-row justify-end gap-12 md:gap-24 xl:gap-32 w-full lg:w-auto">
            
            {/* Company Column */}
            <div className="flex flex-col gap-6">
              <h3 className="font-roboto font-semibold text-white text-[30px] leading-[100%]">Company</h3>
              <ul className="flex flex-col gap-5">
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">About Us</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">How to work?</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Populer Course</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Service</a></li>
              </ul>
            </div>

            {/* Courses Column */}
            <div className="flex flex-col gap-6">
              <h3 className="font-roboto font-semibold text-white text-[30px] leading-[100%]">Courses</h3>
              <ul className="flex flex-col gap-5">
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Categories</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Ofline Course</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Vidio Course</a></li>
              </ul>
            </div>

            {/* Support Column */}
            <div className="flex flex-col gap-6">
              <h3 className="font-roboto font-semibold text-white text-[30px] leading-[100%]">Support</h3>
              <ul className="flex flex-col gap-5">
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">FAQ</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Help Center</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Career</a></li>
                <li><a href="#" className="font-roboto font-normal text-white hover:text-[#FFD170] text-[25px] leading-[100%] whitespace-nowrap">Privacy</a></li>
              </ul>
            </div>

            {/* Contact Info Column */}
            <div className="flex flex-col gap-6">
              <h3 className="font-roboto font-semibold text-white text-[30px] leading-[100%]">Contact Info</h3>
              <ul className="flex flex-col gap-5">
                <li className="font-roboto font-normal text-white text-[25px] leading-[100%]">+0913-705-3875</li>
                <li className="font-roboto font-normal text-white text-[25px] leading-[100%]">ElizabethJ@jourrapide.com</li>
                <li className="font-roboto font-normal text-white text-[25px] leading-[100%]">
                  4808 Skinner Hollow Road<br />
                  Days Creek, OR 97429
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
