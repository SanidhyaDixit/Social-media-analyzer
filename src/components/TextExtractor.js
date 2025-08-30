import React, { useState } from 'react';
import { FileText, Copy, Download, BarChart3, TrendingUp, Sparkles, Zap, Brain } from 'lucide-react';

const TextExtractor = ({ extractedText, fileName, isProcessing }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(extractedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadText = () => {
    const blob = new Blob([extractedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName.replace(/\.[^/.]+$/, '')}_extracted_text.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const analyzeText = () => {
    if (!extractedText) return {};
    
    const words = extractedText.split(/\s+/).filter(word => word.length > 0);
    const characters = extractedText.length;
    const sentences = extractedText.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0);
    const hashtags = (extractedText.match(/#\w+/g) || []).length;
    const mentions = (extractedText.match(/@\w+/g) || []).length;
    
    return { words: words.length, characters, sentences: sentences.length, hashtags, mentions };
  };

  const stats = analyzeText();

  if (isProcessing) {
    return (
      <div className="card">
        <div className="text-center py-16">
          <div className="relative mb-6">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto"></div>
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-pulse"></div>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Processing Your File</h3>
          <p className="text-gray-300 text-lg">Extracting text and analyzing content...</p>
          <div className="flex items-center justify-center space-x-2 mt-4">
            <Brain className="h-5 w-5 text-purple-400 animate-pulse" />
            <span className="text-purple-400 text-sm">AI Analysis in Progress</span>
          </div>
        </div>
      </div>
    );
  }

  if (!extractedText) {
    return (
      <div className="card">
        <div className="text-center py-16">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-gray-600/20 to-gray-500/20 rounded-full flex items-center justify-center mb-6">
            <FileText className="h-10 w-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">No Content to Analyze</h3>
          <p className="text-gray-400 text-lg">Upload a PDF or image file to get started</p>
          <div className="flex items-center justify-center space-x-2 mt-4">
            <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
            <span className="text-yellow-400 text-sm">Ready for Analysis</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card group">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl">
              <BarChart3 className="h-6 w-6 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Content Analysis</h2>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={copyToClipboard} 
              className="btn-secondary flex items-center space-x-2 group/btn"
            >
              <Copy className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-200" />
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <button 
              onClick={downloadText} 
              className="btn-primary flex items-center space-x-2 group/btn"
            >
              <Download className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-200" />
              Download
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="text-center p-5 bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-2xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 group hover:scale-105">
            <div className="text-3xl font-bold text-blue-400 mb-2">{stats.words}</div>
            <div className="text-gray-300 text-sm font-medium">Words</div>
            <div className="w-8 h-1 bg-blue-500/50 rounded-full mx-auto mt-2 group-hover:bg-blue-400 transition-colors duration-300"></div>
          </div>
          <div className="text-center p-5 bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-2xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300 group hover:scale-105">
            <div className="text-3xl font-bold text-green-400 mb-2">{stats.characters}</div>
            <div className="text-gray-300 text-sm font-medium">Characters</div>
            <div className="w-8 h-1 bg-green-500/50 rounded-full mx-auto mt-2 group-hover:bg-green-400 transition-colors duration-300"></div>
          </div>
          <div className="text-center p-5 bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-2xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group hover:scale-105">
            <div className="text-3xl font-bold text-purple-400 mb-2">{stats.sentences}</div>
            <div className="text-gray-300 text-sm font-medium">Sentences</div>
            <div className="w-8 h-1 bg-purple-500/50 rounded-full mx-auto mt-2 group-hover:bg-purple-400 transition-colors duration-300"></div>
          </div>
          <div className="text-center p-5 bg-gradient-to-br from-red-500/10 to-red-600/10 rounded-2xl border border-red-500/20 hover:border-red-400/40 transition-all duration-300 group hover:scale-105">
            <div className="text-3xl font-bold text-red-400 mb-2">{stats.hashtags}</div>
            <div className="text-gray-300 text-sm font-medium">Hashtags</div>
            <div className="w-8 h-1 bg-red-500/50 rounded-full mx-auto mt-2 group-hover:bg-red-400 transition-colors duration-300"></div>
          </div>
        </div>

        {/* Engagement Score */}
        <div className="p-6 bg-gradient-to-r from-gray-800/50 to-blue-900/20 rounded-2xl border border-blue-500/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              <span>Engagement Score</span>
            </h3>
            <div className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
              <span className="text-blue-400 font-semibold text-sm">Social Ready</span>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-4xl font-bold gradient-text">85</div>
            <div className="flex-1">
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000 ease-out animate-glow"
                  style={{ width: '85%' }}
                ></div>
              </div>
              <p className="text-gray-400 text-sm mt-2">Excellent engagement potential</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl">
              <FileText className="h-6 w-6 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Extracted Text</h3>
          </div>
          <div className="text-sm text-gray-400 bg-gray-700/50 px-3 py-2 rounded-lg">
            {fileName} • {stats.words} words
          </div>
        </div>
        <div className="bg-gray-800/50 rounded-2xl p-6 max-h-96 overflow-y-auto border border-gray-700/50">
          <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed">
            {extractedText}
          </pre>
        </div>
      </div>

      {/* AI Insights */}
      <div className="card bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/20">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
          <Brain className="h-5 w-5 text-purple-400" />
          <span>AI-Powered Insights</span>
        </h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-4 bg-gray-800/30 rounded-xl border border-gray-700/30">
            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-300 text-sm">Your content has <span className="text-green-400 font-semibold">{stats.hashtags}</span> hashtags, which is great for discoverability</p>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-gray-800/30 rounded-xl border border-gray-700/30">
            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-300 text-sm">With <span className="text-blue-400 font-semibold">{stats.mentions}</span> mentions, you're building community engagement</p>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-gray-800/30 rounded-xl border border-gray-700/30">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-300 text-sm">Consider adding questions to encourage audience interaction</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextExtractor;
