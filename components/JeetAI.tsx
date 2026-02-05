import React from 'react';
import Image from 'next/image';

const JeetAI = () => {
  const features = [
    {
      title: 'Mains Evaluator',
      description: 'Evaluate Mains answers within minutes',
      active: true,
    },
    {
      title: 'UPSC GPT',
      description: '',
      active: false,
    },
    {
      title: 'Test generators',
      description: '',
      active: false,
    },
    {
      title: 'Current Affairs',
      description: '',
      active: false,
    },
  ];

  return (
    <section 
      className="relative w-full overflow-hidden"
      style={{
        // 757px at 1080px viewport = ~70.1vh, using clamp for responsiveness
        minHeight: 'clamp(500px, 70.1vh, 757px)',
        background: 'linear-gradient(115.34deg, #0E182D 2.01%, #17223E 79.49%)',
      }}
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: 'url(/jeet-ai-bg.png)',
        }}
      />

      {/* Content Container - uses percentage-based positioning relative to 1920px design */}
      <div 
        className="relative z-10 w-full mx-auto"
        style={{
          maxWidth: '1920px',
          // top: 41px at 757px height = ~5.4%
          paddingTop: 'clamp(1.5rem, 5.4%, 41px)',
          // left: 213px at 1920px = ~11.1%
          paddingLeft: 'clamp(1.5rem, 11.1%, 213px)',
          paddingRight: 'clamp(1.5rem, 5%, 96px)',
          paddingBottom: 'clamp(2rem, 8%, 80px)',
        }}
      >
        
        {/* Section Title Badge - left: 524px at 1920px = 27.3%, width: 914px = 47.6% */}
        <div 
          className="flex justify-center"
          style={{
            marginBottom: 'clamp(2rem, calc((239 - 41 - 83) / 757 * 100%), 115px)', // gap between title and first item
          }}
        >
          <div 
            className="inline-flex items-center justify-center rounded-lg"
            style={{
              background: 'transparent',
              boxShadow: '0px 4px 9.7px 0px rgba(255, 255, 255, 0.05) inset',
              // width: 914px at 1920px = 47.6%
              width: 'clamp(280px, 47.6%, 914px)',
              // height: 83px at 757px = ~11%
              height: 'clamp(50px, 11%, 83px)',
            }}
          >
            <h2 
              className="font-sf-pro font-bold text-center"
              style={{
                // Responsive font size based on viewport
                fontSize: 'clamp(1.125rem, 2.08vw, 2.5rem)',
                lineHeight: '140%',
                color: '#F5C67B',
              }}
            >
              Experience Jeet AI in Action
            </h2>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row items-start gap-[clamp(2rem, 5vw, 5rem)]">
          
          {/* Left Side - Feature List */}
          <div 
            className="w-full lg:w-[35%]"
            style={{
              // Spacing between items based on design: ~84px between items at 757px height
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(1.5rem, calc(84 / 757 * 100vh), 84px)',
            }}
          >
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-start cursor-pointer group"
                style={{
                  gap: 'clamp(0.75rem, 1.25vw, 1.5rem)',
                }}
              >
                {/* Arrow Icon */}
                <div 
                  className="flex-shrink-0"
                  style={{
                    marginTop: 'clamp(0.25rem, 0.5vw, 0.5rem)',
                    width: 'clamp(16px, 1.25vw, 24px)',
                    height: 'clamp(16px, 1.25vw, 24px)',
                  }}
                >
                  <Image
                    src="/arrow-icon.png"
                    alt="arrow"
                    width={24}
                    height={24}
                    className="object-contain w-full h-full"
                  />
                </div>
                
                {/* Text Content */}
                <div>
                  <h3 
                    className="font-plus-jakarta font-bold transition-colors group-hover:text-[#F5C67B]"
                    style={{
                      // 30px at 1920px = 1.5625vw
                      fontSize: 'clamp(1rem, 1.5625vw, 30px)',
                      lineHeight: '140%',
                      letterSpacing: '-1px',
                      color: '#DED4C4',
                    }}
                  >
                    {feature.title}
                  </h3>
                  {feature.description && (
                    <p 
                      className="font-inter font-normal"
                      style={{
                        // 30px at 1920px = 1.5625vw, with 0.7 opacity
                        fontSize: 'clamp(0.875rem, 1.5625vw, 30px)',
                        lineHeight: '160%',
                        color: 'rgba(222, 212, 196, 0.7)',
                        marginTop: 'clamp(0.25rem, 0.5vw, 0.5rem)',
                      }}
                    >
                      {feature.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Side - WhatsApp Preview Image */}
          <div className="w-full lg:w-[65%] flex justify-center lg:justify-end">
            <div 
              className="relative rounded-2xl overflow-hidden"
              style={{
                // Make image responsive to viewport
                width: 'clamp(300px, 45vw, 800px)',
                aspectRatio: '4/3',
                boxShadow: '0px 20px 50px rgba(0, 0, 0, 0.3)',
              }}
            >
              <Image
                src="/jeet-ai-preview.png"
                alt="Jeet AI Preview"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JeetAI;
