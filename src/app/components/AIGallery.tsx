'use client';

import { useState } from 'react';
import { ChevronDown} from 'lucide-react';
import { HiDocumentText } from "react-icons/hi2";
import { IoCard } from "react-icons/io5";
import { MobbinIcon } from './icons';
import { ImageIcon, VideoIcon, RealtimeIcon, EnhancerIcon, EditIcon, MotionTransferIcon, TrainIcon, Obj3DIcon, VideoLipsyncIcon, VideoRestyleIcon, MotionLineartIcon } from './ModelIcons';
import Header from './Header';
import FeaturedModelsCarousel from './FeaturedModelsCarousel'

const AIModelGallery = () => {
  const [darkMode, setDarkMode] = useState(true);

  const models = [
    { name: "Image", tag: "PRO", description: "Generate images with custom styles in Flux and Ideogram.", icon: ImageIcon, available: true, link: 'https://www.krea.ai/image' },
    { name: "Video", tag: null, description: "Generate videos with Hailuo, Pika, Runway, Luma, and more.", icon: VideoIcon, available: true, link: 'https://www.krea.ai/video' },
    { name: "Realtime", tag: null, description: "Realtime AI rendering on a canvas. Instant feedback loops.", icon: RealtimeIcon, available: true, link: 'https://www.krea.ai/realtime' },
    { name: "Enhancer", tag: "PRO", description: "Upscale and enhance images and videos up to 22K.", icon: EnhancerIcon, available: true, link: 'https://www.krea.ai/enhancer' },
    { name: "Edit", tag: "PRO", description: "Add objects, change style, or expand photos and generations.", icon: EditIcon, available: true, link: 'https://www.krea.ai/edit' },
    { name: "Video Lipsync", tag: "PRO", description: "Lip sync any video to any audio.", icon: VideoLipsyncIcon, available: true, link: 'https://www.krea.ai/lipsync' },
    { name: "Motion Transfer", tag: "PRO", description: "Transfer motion to images and animate characters.", icon: MotionTransferIcon, available: true, link: 'https://www.krea.ai/motion-transfer' },
    { name: "Train", tag: null, description: "Train Krea to replicate your style, products, or characters.", icon: TrainIcon, available: true, link: 'https://www.krea.ai/train' },
    { name: "Video Restyle", tag: null, description: "Change the style of any video.", icon: VideoRestyleIcon, available: true, link: 'https://www.krea.ai/video-restyle' },
    { name: "3D Objects", tag: null, description: "Generate 3D objects from text or images in seconds.", icon: Obj3DIcon, available: true, link: 'https://www.krea.ai/train' },
    { name: "Motion Lineart", tag: "PRO", description: "2D line art animation creation.", icon: MotionLineartIcon, available: true, link: 'https://www.krea.ai/motion-lineart' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      {/* Main Content */}
      <main className="max-w-7xl md:my-8 mx-auto px-4 sm:px-6 xl:px-8 py-8">
        {/* Featured Models Carousel Section */}
        <FeaturedModelsCarousel darkMode={darkMode} />

        {/* Generate Section */}
        <div className="my-20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Generate</h2>
            <button className={`text-sm font-medium transition-colors ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-500'}`}>
              <ChevronDown className="h-4 w-4 inline-block mr-1" />
              Show all
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {models.map((model, index) => (
              <div
                key={index}
                className={`p-2 rounded-xl  transition-all duration-200 hover:scale-105 cursor-pointer ${darkMode
                  ? 'bg-gray-800 border-gray-700 hover:border-gray-600 hover:bg-gray-750'
                  : 'bg-white/20 border--gray-200 hover:border-gray-300 hover:bg-gray-50'
                  } shadow-xs hover:shadow-md`}
              >
                <div className="flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:space-x-1.5">

                  <div className="flex max-[26rem]:flex-col flex-row sm:items-center gap-2 space-x-2 sm:space-x-0">
                    <span className="text-2xl"><model.icon /></span>
                    <div className='flex flex-col items-start'>
                      <div className='flex items-center justify-center gap-1.5'>
                        <h3 className="font-semibold text-sm">{model.name}</h3>
                        {model.tag && (
                          <span className={`inline-block px-2 py-0.25 text-[10px] font-medium rounded-lg ${darkMode ? 'bg-blue-900/90 text-blue-300' : 'text-blue-50 bg-blue-600/75'
                            }`}>
                            {model.tag}
                          </span>
                        )}
                      </div>
                      <p className={`text-[10px] font-medium wrap-break-word leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {model.description}
                      </p>
                    </div>
                  </div>
                  <div>
                    <button className={`px-3 py-1 text-xs font-semibold rounded-xl transition-colors ${darkMode
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                      : 'bg-stone-200/60 hover:bg-gray-200 text-gray-700'
                      }`}>
                      Open
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mb--8">
          <div className="flex items-center justify-between mb--6">
            <h2 className="text-2xl font-bold">Gallery</h2>
            <div className="flex items-center space-x-2">
              <button className={`text-sm flex items-center rounded-xl px-3 py-1 transition-colors ${darkMode ? 'bg-gray-800 text-gray-400 hover:text-gray-300' : 'bg-stone-200/45 text-gray-600 hover:text-gray-500'}`}>
                <HiDocumentText className="inline-block mr-1" />
                Legal
              </button>
              <button className={`text-sm flex items-center rounded-xl px-3 py-1 transition-colors ${darkMode ? 'bg-gray-800 text-gray-400 hover:text-gray-300' : 'bg-stone-200/45 text-gray-600 hover:text-gray-500'}`}>
                <IoCard className="inline-block mr-1" />
                Pricing
              </button>
            </div>
          </div>
        </div>

      </main>
      
      {/* Footer */}
      <footer className={`mt-8 px-6 lg:px-8 py-4 font-semibold text-lg sm:text-2xl ${darkMode ? 'bg-neutral-900' : 'bg-neutral-700'} text-white border-gray-200 dark:border-gray-800`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="flex items-center space-x-2">
            {/* Logo */}
            <div className='px-1 py-0.5 rounded-md bg-gray-950'>
              <svg aria-label="Krea Logo" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="svelte-qzh0aw"><path d="M8.34 1.266c1.766-.124 3.324 1.105 3.551 2.802.216 1.612-.887 3.171-2.545 3.536-.415.092-.877.066-1.317.122a4.63 4.63 0 0 0-2.748 1.34l-.008.004-.01-.001-.006-.005-.003-.009q0-.009.005-.016a.04.04 0 0 0 .007-.022 438 438 0 0 1-.01-4.541c.003-1.68 1.33-3.086 3.085-3.21" className="svelte-qzh0aw"></path><path d="M8.526 15.305c-2.247-.018-3.858-2.23-3.076-4.3a3.31 3.31 0 0 1 2.757-2.11c.384-.04.845-.03 1.215-.098 1.9-.353 3.368-1.806 3.665-3.657.066-.41.031-.9.128-1.335.449-2.016 2.759-3.147 4.699-2.236 1.011.476 1.69 1.374 1.857 2.447q.051.33.034.818c-.22 5.842-5.21 10.519-11.279 10.47m2.831.93a.04.04 0 0 1-.021-.02l-.001-.006.002-.006q0-.003.003-.004l.006-.003q3.458-.792 5.992-3.185.045-.042.083.007c.27.357.554.74.78 1.106a10.6 10.6 0 0 1 1.585 4.89q.037.53.023.819c-.084 1.705-1.51 3.08-3.31 3.09-1.592.01-2.992-1.077-3.294-2.597-.072-.36-.05-.858-.11-1.238q-.282-1.755-1.715-2.84zm-3.369 6.64c-1.353-.235-2.441-1.286-2.684-2.593a5 5 0 0 1-.05-.817V15.14q0-.021.016-.007c.884.786 1.814 1.266 3.028 1.346l.326.01c1.581.051 2.92 1.087 3.229 2.592.457 2.225-1.557 4.195-3.865 3.793" className="svelte-qzh0aw" data-label="path.svelte-qzh0aw"></path></svg>
            </div>
            <span className="">Krea AI</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className='text-sm'>curated by</span>
            <div className={`${darkMode ? 'text-white' : 'text-white'}`}>
              <MobbinIcon />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AIModelGallery;