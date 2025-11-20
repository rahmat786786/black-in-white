import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface UploadAreaProps {
  onImageSelected: (file: File) => void;
}

const UploadArea: React.FC<UploadAreaProps> = ({ onImageSelected }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const validateAndProcessFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError("Please upload a valid image file (JPEG, PNG, WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
       setError("File size is too large. Please upload an image under 5MB.");
       return;
    }
    setError(null);
    onImageSelected(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-10 transition-all duration-200 ease-in-out flex flex-col items-center justify-center text-center cursor-pointer bg-white
          ${isDragging 
            ? 'border-indigo-500 bg-indigo-50 shadow-lg scale-[1.02]' 
            : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50 shadow-sm'
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
        />
        
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
          {isDragging ? <UploadCloud size={32} /> : <ImageIcon size={32} />}
        </div>

        <h3 className="text-lg font-semibold text-slate-900 mb-1">
          {isDragging ? "Drop image here" : "Upload your B&W Photo"}
        </h3>
        <p className="text-slate-500 text-sm mb-6 max-w-xs">
          Drag and drop or click to browse your files. Supports JPG, PNG, WebP.
        </p>
        
        <button className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors">
          Select Photo
        </button>
      </div>
      
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700 text-sm animate-fade-in">
          <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {['Restore Memories', 'High Quality AI', 'Instant Results'].map((feature, idx) => (
          <div key={idx} className="bg-slate-100 rounded-lg p-3 text-xs font-medium text-slate-600">
            {feature}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploadArea;