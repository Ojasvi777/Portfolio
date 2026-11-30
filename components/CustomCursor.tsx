'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const trailingRef = useRef({ x: -100, y: -100 });
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = 0;

    const tick = () => {
      if (isVisibleRef.current) {
        const dx = targetRef.current.x - trailingRef.current.x;
        const dy = targetRef.current.y - trailingRef.current.y;
        trailingRef.current.x += dx * 0.25;
        trailingRef.current.y += dy * 0.25;

        const offset = isHoveredRef.current ? 22 : 14;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${trailingRef.current.x - offset}px, ${
            trailingRef.current.y - offset
          }px, 0)`;
        }
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${targetRef.current.x - 3}px, ${
            targetRef.current.y - 3
          }px, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisibleRef.current) {
        trailingRef.current = { x: e.clientX, y: e.clientY };
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const hovering = Boolean(
        target &&
          (target.closest('button') ||
            target.closest('a') ||
            target.closest('[role="button"]') ||
            target.closest('input'))
      );
      if (hovering !== isHoveredRef.current) {
        isHoveredRef.current = hovering;
        setIsHovered(hovering);
      }
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Outer Trailing Ring */}
      <div
        ref={ringRef}
        className="fixed rounded-full pointer-events-none border transition-[width,height,border-color,background-color] duration-75 ease-out"
        style={{
          width: isHovered ? 44 : 28,
          height: isHovered ? 44 : 28,
          borderColor: isHovered ? 'rgba(138, 180, 248, 0.7)' : 'rgba(255, 255, 255, 0.35)',
          backgroundColor: isHovered ? 'rgba(138, 180, 248, 0.08)' : 'transparent',
          boxShadow: isHovered ? '0 0 15px rgba(138, 180, 248, 0.4)' : 'none'
        }}
      />

      {/* Center High-precision Dot */}
      <div
        ref={dotRef}
        className="fixed w-1.5 h-1.5 rounded-full bg-blue-400 pointer-events-none"
      />
    </div>
  );
}
