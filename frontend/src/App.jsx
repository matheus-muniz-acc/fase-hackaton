import React, { useState } from 'react';
import ImageUpload from './components/ImageUpload';
import AnalysisReport from './components/AnalysisReport';
import { analyzeDiagram } from './services/api';
import { Shield, Loader2, RefreshCw } from 'lucide-react';

function App() {
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [currentFile, setCurrentFile] = useState(null);

  const handleUpload = async (file) => {
    setCurrentFile(file);
    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeDiagram(file);
      
      if (result.success) {
        setAnalysis(result.analysis);
      } else {
        setError(result.error || 'Analysis failed');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.response?.data?.error || err.message || 'Failed to analyze diagram. Please ensure the backend server is running.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRetry = () => {
    if (currentFile) {
      handleUpload(currentFile);
    }
  };

  const handleClear = () => {
    setCurrentFile(null);
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Shield className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">
              STRIDE Security Analyzer
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            AI-powered threat modeling for your software architecture
          </p>
        </header>

        <main>
          <ImageUpload onUpload={handleUpload} isAnalyzing={isAnalyzing} onClear={handleClear} />

          {isAnalyzing && (
            <div className="flex items-center justify-center space-x-3 mt-8">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
              <p className="text-gray-600 font-medium">
                Analyzing architecture diagram with AI...
              </p>
            </div>
          )}

          {error && (
            <div className="max-w-2xl mx-auto mt-8">
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
              <div className="flex justify-center mt-4">
                <button
                  onClick={handleRetry}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Retry Analysis</span>
                </button>
              </div>
            </div>
          )}

          {analysis && !isAnalyzing && (
            <AnalysisReport analysis={analysis} />
          )}
        </main>

        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>Powered by OpenAI GPT-4 Vision | STRIDE Methodology</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
