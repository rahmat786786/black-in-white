import React from 'react';

const LoadingState: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto text-center py-12">
       <div className="relative w-24 h-24 mx-auto mb-8">
         <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
         <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
         <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
         </div>
       </div>
       
       <h2 className="text-2xl font-bold text-slate-900 mb-2">Analyzing & Colorizing</h2>
       <p className="text-slate-500 max-w-sm mx-auto">
         Our AI is examining the details of your photo and applying realistic colors. This usually takes about 5-10 seconds.
       </p>
       
       <div className="mt-8 max-w-xs mx-auto space-y-2">
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full animate-[progress_2s_ease-in-out_infinite]"></div>
          </div>
       </div>
    </div>
  );
};

export default LoadingState;