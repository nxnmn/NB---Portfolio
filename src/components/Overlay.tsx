"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Parallax calculations (mapping 0-1 scroll progress to offsets/opacities)
  
  // Section 1: 0% to ~20%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], ["0vh", "-20vh"]);

  // Section 2: 25% to 55%
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.45], ["20vh", "-20vh"]);

  // Section 3: 55% to 85%
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.65, 0.8], [0, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.8], ["20vh", "-20vh"]);

  return (
    <div className="absolute inset-0 w-full h-full p-8 md:p-24 flex flex-col justify-center">
      {/* Section 1 - Center */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl mb-4">
            NAMAN BAINS
          </h1>
          <p className="text-xl md:text-3xl text-gray-300 font-light tracking-wide drop-shadow-md mb-8">
            MERN Stack Developer
          </p>
          <div className="flex items-center justify-center gap-6 pointer-events-auto">
            <a href="https://linkedin.com/in/namanbains" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-emerald-400 transition-colors uppercase tracking-widest text-sm">
              LinkedIn
            </a>
            <a href="https://github.com/namanbains" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-emerald-400 transition-colors uppercase tracking-widest text-sm">
              GitHub
            </a>
            <a href="mailto:namanbains2000@gmail.com" className="text-gray-300 hover:text-emerald-400 transition-colors uppercase tracking-widest text-sm">
              Email
            </a>
          </div>
        </div>
      </motion.div>

      {/* Section 2 - Left */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-y-0 left-8 md:left-24 flex items-center pointer-events-none"
      >
        <h2 className="text-4xl md:text-7xl font-bold text-white max-w-2xl leading-tight drop-shadow-xl border-l-4 border-emerald-500 pl-6">
          I build scalable <span className="text-emerald-400">web applications.</span>
        </h2>
      </motion.div>

      {/* Section 3 - Right */}
      <motion.div 
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-y-0 right-8 md:right-24 flex items-center justify-end text-right pointer-events-none"
      >
        <h2 className="text-4xl md:text-7xl font-bold text-white max-w-2xl leading-tight drop-shadow-xl border-r-4 border-fuchsia-500 pr-6 mt-20 md:mt-32">
          Mastering the <span className="text-fuchsia-400 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-600">MERN stack.</span>
        </h2>
      </motion.div>
    </div>
  );
}
