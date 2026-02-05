import React from 'react';
import Image from 'next/image';

const LiveStudyRoom = () => {
  return (
    <section className="bg-[#05070A] min-h-screen w-full flex flex-col items-center justify-center p-10 font-sans">
      
      {/* Top Title */}
      <h1 
        className="font-lora font-bold text-center mb-12"
        style={{
          fontSize: 'clamp(2rem, 3.646vw, 70px)',
          lineHeight: '150%',
          letterSpacing: '-0.015em',
          color: '#FFD170',
        }}
      >
        Live Study Room
      </h1>

      {/* The Positioning Wrapper (Relative) */}
      <div className="relative w-full max-w-5xl">
        
        {/* THE MAIN WHITE CARD (Big Image) */}
        <div className="w-full shadow-2xl rounded-[2rem] overflow-hidden">
          <Image
            src="/main-card.png"
            alt="Study Room Main UI"
            width={1047}
            height={557}
            className="w-full h-auto block"
            priority
          />
        </div>

        {/* THE OVERLAY CARD (Small Image) - Positioned Outside */}
        <div className="absolute -left-20 -bottom-10 w-80 hidden lg:block z-20 drop-shadow-2xl">
          <Image
            src="/overlay-card.png"
            alt="Live Status Overlay"
            width={379}
            height={209}
            className="w-full h-auto rounded-xl border border-white/10"
          />
        </div>

      </div>
    </section>
  );
};

export default LiveStudyRoom;
