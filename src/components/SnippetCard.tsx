import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Copy, Terminal, ChevronRight, RotateCcw } from 'lucide-react';
import { Snippet } from '../data/snippets';

interface SnippetCardProps {
  snippet: Snippet;
}

export const SnippetCard: React.FC<SnippetCardProps> = ({ snippet }) => {
  const [copied, setCopied] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Mouse position tracking for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth the mouse movement
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  // Transform mouse position to rotation values (tilt effect)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isFlipped) return; // Disable tilt when showing code to allow text selection
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize mouse position relative to card center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="perspective-1200 w-full h-[320px]" ref={ref}>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: -50 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ 
          rotateX, 
          rotateY, 
        }}
        className="w-full h-full relative preserve-3d cursor-pointer group"
      >
        {/* Flipper Container */}
        <motion.div
          className="w-full h-full relative preserve-3d"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          {/* ================= FRONT FACE ================= */}
          <div 
            className="absolute inset-0 backface-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border border-slate-700/50 rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl shadow-black/50"
            onClick={() => setIsFlipped(true)}
          >
            {/* Decorative Background Elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none group-hover:bg-indigo-500/30 transition-colors duration-500" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full pointer-events-none group-hover:bg-purple-500/30 transition-colors duration-500" />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                    <Terminal className="w-5 h-5 text-indigo-400" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 bg-slate-800/80 text-slate-300 rounded-full border border-slate-700/50 backdrop-blur-md">
                    {snippet.category}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-slate-100 mb-2 leading-tight group-hover:text-indigo-300 transition-colors">
                {snippet.title}
              </h3>
              <p className="text-sm text-slate-400 line-clamp-3">
                {snippet.description}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between mt-6">
              <div className="text-xs text-slate-500 font-medium">
                {snippet.language.toUpperCase()}
              </div>
              <button className="flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 px-4 py-2 rounded-xl transition-colors">
                View Code
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ================= BACK FACE ================= */}
          <div 
            className="absolute inset-0 backface-hidden bg-[#0d1117] border border-slate-700/50 rounded-2xl flex flex-col shadow-2xl shadow-black/50 overflow-hidden"
            style={{ transform: 'rotateY(180deg)' }}
          >
             {/* Header of Back Face */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-[#0d1117]/80 backdrop-blur-md z-10">
              <button 
                onClick={(e) => { e.stopPropagation(); setIsFlipped(false); }}
                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-2 text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                Back
              </button>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors text-sm font-medium"
              >
                {copied ? <><Check className="w-4 h-4 text-emerald-400" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy</>}
              </button>
            </div>

            {/* Code Content */}
            <div className="flex-1 overflow-auto relative">
              {/* Subtle inner shadow for depth */}
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] z-10"></div>
              <pre className="p-4 text-sm font-mono text-slate-300 w-full h-full">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
