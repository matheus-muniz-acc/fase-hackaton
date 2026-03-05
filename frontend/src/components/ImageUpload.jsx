import React, { useState } from 'react';
import { Upload, Image as ImageIcon, X, AlertCircle } from 'lucide-react';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const ALLOWED_EXTENSIONS = /\.(jpg|jpeg|png)$/i;

const ImageUpload = ({ onUpload, isAnalyzing, onClear }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fileError, setFileError] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (!ALLOWED_TYPES.includes(file.type) || !ALLOWED_EXTENSIONS.test(file.name)) {
      setFileError(`"${file.name}" is not supported. Please upload a PNG, JPG or JPEG file.`);
      return;
    }
    setFileError(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    onUpload(file);
  };

  const handleClear = () => {
    setPreview(null);
    setFileError(null);
    if (onClear) {
      onClear();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
          disabled={isAnalyzing}
        />
        
        {preview ? (
          <div className="space-y-4">
            <div className="relative">
              <img 
                src={preview} 
                alt="Preview" 
                className="max-h-64 mx-auto rounded-lg shadow-md"
              />
              {!isAnalyzing && (
                <button
                  onClick={handleClear}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors"
                  title="Clear image"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <p className="text-sm text-gray-600">
              {isAnalyzing ? 'Analyzing diagram...' : 'Ready to analyze'}
            </p>
          </div>
        ) : (
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 bg-blue-100 rounded-full">
                {dragActive ? (
                  <ImageIcon className="w-12 h-12 text-blue-600" />
                ) : (
                  <Upload className="w-12 h-12 text-blue-600" />
                )}
              </div>
              <div>
                <p className="text-lg font-medium text-gray-700">
                  Drop your architecture diagram here
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  or click to browse (PNG, JPG)
                </p>
              </div>
            </div>
          </label>
        )}
      </div>
      {fileError && (
        <div className="flex items-start space-x-2 mt-3 text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-3">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <p className="text-sm">{fileError}</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
