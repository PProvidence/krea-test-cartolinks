import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface FeaturedModel {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  imagePath: string;
  buttonText: string;
  background: string;
}

interface FeaturedModelsCarouselProps {
  darkMode: boolean;
}

const FeaturedModelsCarousel: React.FC<FeaturedModelsCarouselProps> = ({ darkMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const latestFeaturedModels: FeaturedModel[] = [
    {
      id: 1,
      title: "WAN 2.2",
      subtitle: "WAN 2.2 Image generation",
      description: "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
      badge: "NEW IMAGE MODEL",
      imagePath: '/announce-wan-2-2-image.webp',
      buttonText: "Try WAN 2.2",
      background: "from-orange-500/20 to-pink-500/20"
    },
    {
      id: 2,
      title: "Open Source",
      subtitle: "FLUX.1 Krea",
      description: "We're making the weights to our FLUX.1 Krea model open-source. Download and run our model weights, read the technical report, or generate with it in Krea Image.",
      badge: "OPEN SOURCE MODEL",
      imagePath: '/OSSKreaFlux1_poster.webp',
      buttonText: "Read Flux.1 Krea Report",
      background: "from-blue-500/20 to-purple-500/20"
    },
    {
      id: 3,
      title: "Motion Transfer",
      subtitle: "Introducing Motion Transfer",
      description: "Bring motion into your characters. Upload any image, record a video of yourself, and make your characters smile, talk, and dance. Powered by Runway Act 2.",
      badge: "NEW MOTION MODEL",
      imagePath: '/motionTransfer_homepage_poster.webp',
      buttonText: "Try Motion Transfer",
      background: "from-green-500/20 to-teal-500/20"
    },
    {
      id: 4,
      title: "Seedream 4",
      subtitle: "Seedream 4.0",
      description: "Try the brand new and record-breaking image generation model Seedream 4.0 by ByteDance.",
      badge: "NEW IMAGE MODEL",
      imagePath: '/seedream-4-announcement.webp',
      buttonText: "Start Generating",
      background: "from-purple-500/20 to-pink-500/20"
    }
  ];

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const itemWidth = container.scrollWidth / latestFeaturedModels.length;
      container.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
    }
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % latestFeaturedModels.length;
    scrollToIndex(nextIndex);
  };

  const prevSlide = () => {
    const prevIndex = currentIndex === 0 ? latestFeaturedModels.length - 1 : currentIndex - 1;
    scrollToIndex(prevIndex);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % latestFeaturedModels.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, latestFeaturedModels.length]);

  // Handle scroll snap detection
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const itemWidth = container.scrollWidth / latestFeaturedModels.length;
      const scrollLeft = container.scrollLeft;
      const newIndex = Math.round(scrollLeft / itemWidth);
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [currentIndex, latestFeaturedModels.length]);

  // Hover interactions
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <div className="relative w-full max-w-7xl mx-auto">
      {/* Main Carousel Container */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory gap-4 md:gap-6 pb-4"
          style={{ 
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {latestFeaturedModels.map((model, index) => (
            <div
              key={model.id}
              className="flex-none w-[85%] sm:w-[75%] md:w-[77%] lg:w-[77%] xl:w-[67%] 2xl:w-[45%] snap-start"
            >
              <div className={`relative overflow-hidden rounded-2xl md:rounded-3xl h-[350px] md:h-[450px] ${darkMode ? 'bg-black' : 'bg-gray-900'}`}>
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={model.imagePath}
                    alt={model.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.backgroundImage = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='grad${model.id}' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f59e0b;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23ec4899;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23grad${model.id})'/%3E%3Ctext x='400' y='250' text-anchor='middle' dy='.3em' fill='white' font-size='32' font-weight='bold'%3E${model.title}%3C/text%3E%3C/svg%3E")`;
                    }}
                  />
                </div>

                {/* Gradient Overlays */}
                <div className={`absolute inset-0 bg-gradient-to-r ${model.background} ${darkMode ? 'opacity-50' : 'opacity-30'} z-10`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent z-15" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-6 z-20">
                  {/* Badge */}
                  <div>
                    <span className={`inline-block px-3 py-1 ${darkMode ? 'bg-white/30' : 'bg-white/20'} backdrop-blur-sm rounded-full text-xs font-medium text-white uppercase tracking-wide`}>
                      {model.badge}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="space-y--4 flex flex-col lg:flex-row justify-between">
                    <div>
                      <h2 className="text-lg md:text-2xl xl:text-3xl text-white font-semibold leading-tight mb-2">
                        {model.subtitle}
                      </h2>
                      <p className="text-white/85 text-sm md:text-base leading-relaxed line--clamp-3 max-w-sm">
                        {model.description}
                      </p>
                    </div>

                    {/* CTA Button */}
                    <div className='self-end'>
                      <button className={`${darkMode ? 'bg-gray-100 text-gray-900 hover:bg-white' : 'bg-white text-black hover:bg-gray-100'} px-4 py-2 md:px-6 md:py-3 rounded-full text-[10px] md:text-xs font-medium transition-colors duration-200 shadow-lg`}>
                        {model.buttonText}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom Controls */}
      <div className="grid grid-cols-3 items-center mt-6">
        {/* Left spacer */}
        <div></div>
        
        {/* Center - Pagination Dots */}
        <div className="flex justify-center space-x-2">
          {latestFeaturedModels.map((_, index) => (
            <button
            key={index}
              onClick={() => scrollToIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? (darkMode ? 'bg-white' : 'bg-gray-800')
                  : (darkMode ? 'bg-white/40 hover:bg-white/60' : 'bg-gray-400 hover:bg-gray-600')
                }`}
                aria-label={`Go to slide ${index + 1}`}
                />
              ))}
        </div>

        {/* Right - Navigation Arrows */}
        <div className="flex justify-end space-x-2">
          <button
            onClick={prevSlide}
            className={`w-8 h-8 ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-200/45 hover:bg-gray-300/30 text-gray-700'} backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200`}
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={nextSlide}
            className={`w-8 h-8 ${darkMode ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-200/45 hover:bg-gray-300/30 text-gray-700'} backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200`}
            aria-label="Next slide"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedModelsCarousel;