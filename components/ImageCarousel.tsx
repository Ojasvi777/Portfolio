'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselImage {
  src: string;
  caption?: string;
  alt?: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  autoPlayInterval?: number; // default 3000ms
  className?: string;
}

export default function ImageCarousel({
  images,
  autoPlayInterval = 3000,
  className = ''
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  // Fallback safe images list: filter out broken items
  const safeImages = images.length > 0 ? images : [{ src: '/ojasvi.png', caption: 'Ojasvi Kathuria' }];

  // Autoplay timer
  useEffect(() => {
    if (isPaused || safeImages.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % safeImages.length);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isPaused, safeImages.length, autoPlayInterval]);

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % safeImages.length);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  const currentImage = safeImages[currentIndex] || safeImages[0];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.98
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 320, damping: 32 },
        opacity: { duration: 0.22 }
      }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: 'spring', stiffness: 320, damping: 32 },
        opacity: { duration: 0.18 }
      }
    })
  };

  return (
    <div
      className={`relative w-full h-full rounded-xl overflow-hidden bg-[#070c18] border border-white/20 shadow-2xl group select-none ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slide Image Container */}
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#0a1122] to-[#040813]">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full flex items-center justify-center p-1"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={currentImage.src}
                alt={currentImage.alt || currentImage.caption || 'Product screenshot'}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-contain drop-shadow-md"
                unoptimized
                priority
                onError={(e: any) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src && !target.src.includes('ojasvi.png')) {
                    target.src = '/ojasvi.png';
                  }
                }}
              />
              {/* Subtle bottom-only caption gradient - never darkens the actual screenshot */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
            </div>

            {/* Slide Caption Badge */}
            {currentImage.caption && (
              <div className="absolute bottom-2 left-2 right-12 z-10 pointer-events-none">
                <span className="inline-block px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white truncate max-w-full pointer-events-auto shadow-lg">
                  {currentImage.caption}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Index Dots */}
      {safeImages.length > 1 && (
        <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
          {safeImages.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setDirection(i > currentIndex ? 1 : -1);
                setCurrentIndex(i);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                i === currentIndex ? 'bg-blue-400 w-3' : 'bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* Navigation Controls */}
      {safeImages.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/70 hover:bg-blue-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm border border-white/20 cursor-pointer shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/70 hover:bg-blue-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm border border-white/20 cursor-pointer shadow-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
}
