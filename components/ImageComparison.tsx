import React, { useState, useRef, useEffect } from 'react';
import { Download, RotateCcw, Sparkles } from 'lucide-react';

interface ImageComparisonProps {
  original: string;
  processed: string;
  onReset: () => void;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({ original, processed, onReset }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = () => setIsResizing(true);
  const handleMouseUp = () => setIsResizing(false);
  
  const handleMouseMove = (e: React.MouseEvent | MouseEvent) => {
    if (!isResizing || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = (('touches' in e ? (e as unknown as React.TouchEvent).touches[0].clientX : (e as React.MouseEvent).clientX) - rect.left);
    const width = rect.width;
    const percentage = Math.max(0, Math.min(100, (x / width) * 100));
    
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const width = rect.width;
    const percentage = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(percentage);
  }

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove as any);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove as any);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = processed;
    link.download = 'chromapast-colorized.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center space-x-2 text-indigo-900 font-semibold">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <span>Colorization Complete</span>
            </div>
            <div className="text-xs text-slate-500 font-medium bg-slate-200 px-2 py-1 rounded">
                Drag slider to compare
            </div>
        </div>

        <div 
            ref={containerRef}
            className="relative w-full h-[400px] sm:h-[600px] cursor-ew-resize select-none overflow-hidden bg-slate-900 flex items-center justify-center"
            onMouseDown={handleMouseDown}
            onTouchMove={handleTouchMove}
        >
           {/* Background Image (Original B&W) */}
           <img 
             src={original} 
             alt="Original Black and White" 
             className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
           />
           
           {/* Foreground Image (Colorized) - Clipped */}
           <div 
             className="absolute inset-0 w-full h-full overflow-hidden"
             style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
           >
             <img 
               src={processed} 
               alt="Colorized Version" 
               className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
             />
           </div>

           {/* Slider Handle */}
           <div 
             className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10 flex items-center justify-center"
             style={{ left: `${sliderPosition}%` }}
           >
             <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center transform -translate-x-0.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600">
                    <path d="m9 18 6-6-6-6"/>
                    <path d="m15 18-6-6 6-6"/>
                </svg>
             </div>
           </div>

           {/* Labels */}
           <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm font-medium pointer-events-none">
             Original
           </div>
           <div className="absolute bottom-4 right-4 bg-indigo-600/80 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm font-medium pointer-events-none">
             Colorized
           </div>
        </div>

        <div className="p-6 bg-white flex flex-col sm:flex-row gap-4 justify-center items-center">
           <button 
             onClick={onReset}
             className="w-full sm:w-auto px-6 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 focus:ring-2 focus:ring-slate-200 transition-colors flex items-center justify-center"
           >
             <RotateCcw className="w-4 h-4 mr-2" />
             Colorize Another
           </button>
           
           <button 
             onClick={handleDownload}
             className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg shadow hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors flex items-center justify-center"
           >
             <Download className="w-4 h-4 mr-2" />
             Download Result
           </button>
        </div>
      </div>
    </div>
  );
};

export default ImageComparison;