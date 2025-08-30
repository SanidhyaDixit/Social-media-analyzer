import React from 'react';
import { FileText, Image, Upload, Zap, Sparkles, Brain } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl animate-float">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text mb-1">
                Social Media Content Analyzer
              </h1>
              <p className="text-gray-300 text-sm flex items-center space-x-2">
                <Brain className="h-4 w-4 text-purple-400" />
                <span>AI-powered text extraction & analysis</span>
                <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors duration-300 group">
              <div className="p-2 bg-red-500/20 rounded-lg group-hover:bg-red-500/30 transition-colors duration-300">
                <FileText className="h-5 w-5 text-red-400" />
              </div>
              <span className="text-sm font-medium">PDF Support</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors duration-300 group">
              <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors duration-300">
                <Image className="h-5 w-5 text-blue-400" />
              </div>
              <span className="text-sm font-medium">OCR Processing</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors duration-300 group">
              <div className="p-2 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors duration-300">
                <Upload className="h-5 w-5 text-green-400" />
              </div>
              <span className="text-sm font-medium">Drag & Drop</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
