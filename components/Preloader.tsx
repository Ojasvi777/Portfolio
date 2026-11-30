'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if preloader has already played in this browser session
    const hasLoaded = sessionStorage.getItem('ojasvi_depot_preloader_seen');
    if (hasLoaded) {
      setLoading(false);
      return;
    }

    // Fast, responsive entrance: 600ms total
    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem('ojasvi_depot_preloader_seen', 'true');
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          onClick={() => setLoading(false)}
          className="fixed inset-0 z-[99999] bg-[#070e1e] flex flex-col justify-between items-center pointer-events-auto select-none overflow-hidden cursor-pointer"
          title="Click to skip"
        >
          {/* Top Crane Rail */}
          <div className="relative w-full h-3 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-600 border-b border-slate-500 shadow-md">
            <div className="absolute top-0.5 inset-x-0 h-[1px] bg-slate-300/50" />
          </div>

          {/* Crane & Container Descending Sequence */}
          <div className="relative flex-1 flex flex-col items-center justify-center">
            <motion.div
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="flex flex-col items-center"
            >
              {/* Trolley Carriage */}
              <div className="relative w-16 h-7 bg-white rounded-sm border border-slate-300 shadow-xl flex items-center justify-center">
                <div className="w-8 h-2 bg-slate-200 rounded-sm border border-slate-300" />
              </div>

              {/* Hoist Arm */}
              <div className="w-1.5 h-12 bg-white shadow-sm" />

              {/* Spreader Claw */}
              <div className="relative -mt-0.5 w-32 h-3.5 bg-white rounded-sm border border-slate-300 shadow-xl flex items-center justify-between px-1">
                <div className="w-3 h-6 bg-white rounded-b border border-slate-300 -mb-5" />
                <div className="w-12 h-1 bg-blue-500 rounded-full" />
                <div className="w-3 h-6 bg-white rounded-b border border-slate-300 -mb-5" />
              </div>

              {/* The Name Container: "OJASVI" */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative mt-1 w-56 md:w-64 h-28 md:h-32 rounded-sm shadow-2xl bg-[#b91c1c] border border-white/20 flex flex-col items-center justify-center"
              >
                {/* ISO Corner Castings */}
                <div className="absolute top-1 left-1 w-3 h-3 bg-slate-950 border border-white/30 rounded-sm" />
                <div className="absolute top-1 right-1 w-3 h-3 bg-slate-950 border border-white/30 rounded-sm" />
                <div className="absolute bottom-1 left-1 w-3 h-3 bg-slate-950 border border-white/30 rounded-sm" />
                <div className="absolute bottom-1 right-1 w-3 h-3 bg-slate-950 border border-white/30 rounded-sm" />

                {/* Stencil Name Typography */}
                <div className="relative z-10 text-center">
                  <span className="font-mono font-black text-2xl md:text-3xl tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] uppercase">
                    OJASVI KATHURIA
                  </span>
                  <div className="text-[10px] font-mono tracking-widest text-white/80 uppercase mt-0.5">
                    PRODUCT &amp; AI SYSTEMS · 2026
                  </div>
                </div>

                {/* Ground Touchdown Shadow */}
                <div className="absolute -bottom-3 inset-x-4 h-2.5 bg-black/60 blur-md rounded-full" />
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Dock Status Line */}
          <div className="pb-6 text-center">
            <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
              Click anywhere to enter depot
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
