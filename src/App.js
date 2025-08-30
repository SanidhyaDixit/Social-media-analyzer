import React from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import TextExtractor from './components/TextExtractor';
import { useState } from 'react';

function App() {
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleTextExtracted = (text, name) => {
    setExtractedText(text);
    setFileName(name);
    setIsProcessing(false);
  };

  const handleProcessingStart = () => {
    setIsProcessing(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <FileUpload 
              onTextExtracted={handleTextExtracted}
              onProcessingStart={handleProcessingStart}
            />
          </div>
          <div className="space-y-6">
            <TextExtractor 
              extractedText={extractedText}
              fileName={fileName}
              isProcessing={isProcessing}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
