// components/HomeCarousel.tsx hoặc app/page.tsx (nếu là trang home)
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Facebook,
  X,
} from 'lucide-react';
import Lottie from 'react-lottie';
// import rightArrowJson from '@/static/Assets/Image/Lottie/rightArrow.json'; // giữ nguyên nếu bạn còn dùng

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils'; // utils để merge className
import next from 'next';

const slides = [
  {
    title: 'VỀ CHÚNG TÔI',
    route: '/gioithieu',
    mobileSize: 'text-5xl',
  },
  {
    title: 'KÝ GỬI',
    route: '/kygui',
    mobileSize: 'text-6xl',
  },
  {
    title: 'MUA SẮM',
    route: '/muasam',
    mobileSize: 'text-5xl',
  },
];

export default function HomeCarousel() {
  const router = useRouter();
  const [isHideText, setIsHideText] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showFooter, setShowFooter] = useState(false);

  const defaultOptions = {
    loop: true,
    autoplay: true,
    // animationData: rightArrowJson,
    rendererSettings: { preserveAspectRatio: 'xMidYMid slice' },
  };

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowSidebar(true);
      setShowFooter(true);
    }, 200);

    return () => clearTimeout(timer1);
  }, []);

  const handleNavigate = (route: string) => {
    setIsHideText(true);
    setTimeout(() => {
      router.push(route);
    }, 800);
  };

  return (
    <>
      {/* Desktop + Tablet */}
      <div className="relative hidden md:flex h-screen w-full flex-row items-center justify-center overflow-hidden">
        {/* Left Sidebar - GIVEAWAY */}
        <div
          className={cn(
            'absolute left-0 bottom-32 z-10 -rotate-90 origin-bottom-left translate-x-[-100px] transition-all duration-1000',
            showSidebar && 'translate-x-0 rotate-[-90deg]'
          )}
        >
          <span className="text-lg font-medium tracking-widest">GIVEAWAY</span>
        </div>

        {/* Right Sidebar - PREMIUM */}
        <div
          className={cn(
            'absolute right-0 top-20 z-10 rotate-90 origin-top-right translate-x-[100px] transition-all duration-1000',
            showSidebar && 'translate-x-0 rotate-90'
          )}
        >
          <span className="text-lg font-medium tracking-widest">PREMIUM</span>
        </div>

        {/* Main Carousel */}
        <div
          className="relative w-full h-full cursor-pointer"
          onClick={() => handleNavigate(slides[1].route)}
        >
          <Lottie
            options={defaultOptions}
            height={120}
            width={120}
            speed={0.5}
            style={{
              position: 'absolute',
              right: 20,
              bottom: 100,
              pointerEvents: 'none',
              zoom: 0.8,
            }}
          />

          <Carousel className="w-full h-full">
            <CarouselContent>
              {slides.map(slide => (
                <CarouselItem key={slide.route} className="h-screen">
                  <div className="flex h-full w-full items-center pl-[10%]">
                    <h1
                      onClick={e => {
                        e.stopPropagation();
                        handleNavigate(slide.route);
                      }}
                      className={cn(
                        'cursor-pointer text-6xl font-medium uppercase tracking-wider text-black transition-opacity duration-1000',
                        isHideText && 'opacity-0'
                      )}
                    >
                      {slide.title}
                    </h1>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Footer */}
        <div
          className={cn(
            'absolute bottom-8 left-0 right-0 flex items-center justify-between px-12 transition-transform duration-1000 translate-y-20',
            showFooter && 'translate-y-0'
          )}
        >
          <div className="flex items-center">
            <a
              href="https://www.chendinh.com/work/giveaway-premium"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-gray-300 hover:text-yellow-600 transition-colors"
            >
              *ChenDinh Solutions
            </a>
          </div>

          <div className="flex items-center gap-8">
            <span className="text-sm text-gray-300">Follow us</span>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/giveawaypremium_quan1/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-6 w-6 text-gray-300 hover:text-white transition-colors" />
              </a>
              <a
                href="https://www.facebook.com/giveawaypremiumquan1/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-6 w-6 text-gray-300 hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="relative flex md:hidden h-screen w-full flex-col items-center justify-center overflow-hidden">
        {/* Left Sidebar */}
        <div
          className={cn(
            'absolute left-0 top-24 -rotate-90 origin-bottom-left translate-x-[-100px] transition-all duration-1000',
            showSidebar && 'translate-x-0 rotate-[-90deg]'
          )}
        >
          <span className="text-base font-medium tracking-widest">
            GIVEAWAY
          </span>
        </div>

        {/* Right Sidebar */}
        <div
          className={cn(
            'absolute right-0 bottom-32 rotate-90 origin-top-right translate-x-[100px] transition-all duration-1000',
            showSidebar && 'translate-x-0 rotate-90'
          )}
        >
          <span className="text-base font-medium tracking-widest">PREMIUM</span>
        </div>

        {/* Mobile Carousel */}
        <div className="relative w-full h-full cursor-pointer">
          <Lottie
            options={defaultOptions}
            height={80}
            width={80}
            speed={0.5}
            style={{
              position: 'absolute',
              right: 10,
              bottom: 60,
              pointerEvents: 'none',
              zoom: 0.5,
            }}
          />

          <Carousel className="w-full h-full">
            <CarouselContent>
              {slides.map(slide => (
                <CarouselItem
                  key={slide.route}
                  className="h-screen flex items-center justify-start pl-[10%]"
                >
                  <h1
                    onClick={() => handleNavigate(slide.route)}
                    className={cn(
                      'uppercase font-medium text-white transition-opacity duration-800',
                      slide.mobileSize,
                      isHideText && 'opacity-0'
                    )}
                  >
                    {slide.title}
                  </h1>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Mobile Footer */}
        <div
          className={cn(
            'absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4 px-6 transition-transform duration-1000 translate-y-20',
            showFooter && 'translate-y-0'
          )}
        >
          <div className="w-full max-w-xs border-t border-gray-400" />

          <div className="flex w-full items-center justify-between">
            <a
              href="https://www.chendinh.com/work/giveaway-premium"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-gray-300 hover:text-yellow-600"
            >
              *ChenDinh Solutions
            </a>

            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-300">Follow us</span>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/giveawaypremium_quan1/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="h-5 w-5 text-gray-300 hover:text-white" />
                </a>
                <a
                  href="https://www.facebook.com/giveawaypremiumquan1/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="h-5 w-5 text-gray-300 hover:text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
