import React from 'react';
import Image from 'next/image';

const DownloadApp = () => {
  return (
    <section 
      className="relative w-full overflow-hidden bg-white flex justify-center py-20"
      style={{
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* Content Container - 1920px width reference */}
      <div className="relative z-10 w-[1920px] h-[1000px] shrink-0 transform scale-[0.4] sm:scale-[0.5] md:scale-[0.6] lg:scale-[0.8] xl:scale-100 origin-top">
        
        {/* Title Container */}
        <div 
          className="absolute flex items-center justify-center"
          style={{
            width: '658px',
            height: '83px',
            top: '0px',
            left: '622px',
          }}
        >
          <h2 
            className="font-lora font-bold text-center p-0 m-0"
            style={{
              fontSize: '70px',
              lineHeight: '150%',
              letterSpacing: '-0.015em',
              color: '#00052E', 
              whiteSpace: 'nowrap',
            }}
          >
            Download the App
          </h2>
        </div>

        {/* iPhone Image */}
        <div 
          className="absolute"
          style={{
            width: '360px',
            height: '767px',
            left: '773px',
            // Top calculation:
            // Title Top: 5262
            // Image Top: 5396
            // Difference: 134px
            top: '134px', 
          }}
        >
          <Image 
            src="/app-download-iphone.png" 
            alt="Download our App - iPhone Preview" 
            fill
            className="object-contain"
            priority
          />
        </div>

      </div>
    </section>
  );
};

export default DownloadApp;
