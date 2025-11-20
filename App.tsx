import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import UploadArea from './components/UploadArea';
import ImageComparison from './components/ImageComparison';
import LoadingState from './components/LoadingState';
import { colorizeImage } from './services/gemini';
import { ImageState, ProcessStatus } from './types';
import { Wand2, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<ProcessStatus>(ProcessStatus.IDLE);
  const [originalImage, setOriginalImage] = useState<ImageState | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleImageSelected = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      // Extract base64 data without prefix for API
      const base64Data = result.split(',')[1];
      
      setOriginalImage({
        file,
        previewUrl: result,
        base64Data,
        mimeType: file.type
      });
      setStatus(ProcessStatus.UPLOADING);
      setErrorMessage(null);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleProcessImage = async () => {
    if (!originalImage?.base64Data) return;

    setStatus(ProcessStatus.PROCESSING);
    setErrorMessage(null);

    try {
      const colorizedBase64 = await colorizeImage(originalImage.base64Data, originalImage.mimeType);
      // Append prefix for display
      const fullDataUrl = `data:image/png;base64,${colorizedBase64}`;
      setResultImage(fullDataUrl);
      setStatus(ProcessStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(ProcessStatus.ERROR);
      setErrorMessage("Failed to colorize the image. Please try again or use a different photo.");
    }
  };

  const handleReset = () => {
    setStatus(ProcessStatus.IDLE);
    setOriginalImage(null);
    setResultImage(null);
    setErrorMessage(null);
  };

  const handleCancelPreview = () => {
    setStatus(ProcessStatus.IDLE);
    setOriginalImage(null);
    setResultImage(null);
    setErrorMessage(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12">
        {/* Intro Section */}
        {status === ProcessStatus.IDLE && (
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Bring Your History to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Life</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Upload your old black and white photos and watch as our advanced AI realistically restores their original colors in seconds.
            </p>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex flex-col items-center justify-center w-full">
          
          {status === ProcessStatus.IDLE && (
            <UploadArea onImageSelected={handleImageSelected} />
          )}

          {status === ProcessStatus.UPLOADING && originalImage && (
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 p-6 animate-fade-in">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-xl font-semibold text-slate-800">Preview Selection</h3>
                 <button onClick={handleCancelPreview} className="text-sm text-slate-500 hover:text-red-600 font-medium">
                   Cancel
                 </button>
               </div>
               
               <div className="relative w-full h-64 sm:h-96 bg-slate-100 rounded-lg overflow-hidden mb-6 group">
                  <img 
                    src={originalImage.previewUrl || ''} 
                    alt="Preview" 
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none"></div>
               </div>

               <div className="flex justify-center">
                 <button 
                   onClick={handleProcessImage}
                   className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:scale-105"
                 >
                   <Wand2 className="w-5 h-5 mr-2" />
                   Colorize Photo
                 </button>
               </div>
            </div>
          )}

          {status === ProcessStatus.PROCESSING && (
            <LoadingState />
          )}

          {status === ProcessStatus.SUCCESS && originalImage && resultImage && (
            <ImageComparison 
              original={originalImage.previewUrl || ''}
              processed={resultImage}
              onReset={handleReset}
            />
          )}

          {status === ProcessStatus.ERROR && (
             <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center border border-red-100">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h3>
                <p className="text-slate-600 mb-6">{errorMessage}</p>
                <button 
                  onClick={handleReset}
                  className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  Try Again
                </button>
             </div>
          )}

        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} ChromaPast. Powered by Gemini 2.5.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;