import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Image, X, AlertCircle, Sparkles, Zap, Info } from 'lucide-react';
import { extractTextFromPDF, extractTextFromImage } from '../utils/textExtraction';

const FileUpload = ({ onTextExtracted, onProcessingStart }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setError('');
    setUploadedFile(file);
    setIsProcessing(true);
    onProcessingStart();

    try {
      let extractedText = '';
      
      if (file.type === 'application/pdf') {
        extractedText = await extractTextFromPDF(file);
      } else if (file.type.startsWith('image/')) {
        extractedText = await extractTextFromImage(file);
      }

      if (extractedText.trim()) {
        onTextExtracted(extractedText, file.name);
      } else {
        setError('No text could be extracted from this file. Please try a different file.');
      }
    } catch (err) {
      console.error('Processing error:', err);
      setError(err.message || 'An unexpected error occurred while processing the file.');
    } finally {
      setIsProcessing(false);
    }
  }, [onTextExtracted, onProcessingStart]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tiff']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    onDropRejected: (rejectedFiles) => {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === 'file-too-large') {
        setError('File is too large. Please upload a file smaller than 10MB.');
      } else if (rejection.errors[0]?.code === 'file-invalid-type') {
        setError('Invalid file type. Please upload a PDF or image file.');
      } else {
        setError('File upload failed. Please try again.');
      }
    }
  });

  const removeFile = () => {
    setUploadedFile(null);
    setError('');
  };

  const getFileIcon = (fileType) => {
    if (fileType === 'application/pdf') {
      return <FileText className="h-10 w-10 text-red-400" />;
    }
    return <Image className="h-10 w-10 text-blue-400" />;
  };

  const getFileTypeLabel = (fileType) => {
    if (fileType === 'application/pdf') {
      return 'PDF Document';
    }
    return 'Image File';
  };

  const getErrorIcon = (errorMessage) => {
    if (errorMessage.includes('network') || errorMessage.includes('unavailable')) {
      return <AlertCircle className="h-6 w-6 text-yellow-400" />;
    }
    return <AlertCircle className="h-6 w-6 text-red-400" />;
  };

  const getErrorType = (errorMessage) => {
    if (errorMessage.includes('network') || errorMessage.includes('unavailable')) {
      return 'warning';
    }
    return 'error';
  };

  return (
    <div className="space-y-6">
      <div className="card group relative overflow-hidden">
        {/* Particle effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-4 left-4 w-2 h-2 bg-blue-400/30 rounded-full animate-pulse"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-purple-400/30 rounded-full animate-pulse delay-300"></div>
          <div className="absolute bottom-6 left-12 w-1.5 h-1.5 bg-green-400/30 rounded-full animate-pulse delay-700"></div>
        </div>

        <div className="text-center mb-6 relative z-10">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
            <h2 className="text-2xl font-bold text-white">
              Upload Your Content
            </h2>
            <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
          </div>
          <p className="text-gray-300 text-lg">
            Drag and drop your PDF or image files here, or click to browse
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Supports Hindi, English, and Hinglish content
          </p>
        </div>

        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-500 group-hover:scale-[1.02] relative overflow-hidden ${
            isDragActive
              ? 'border-blue-500 bg-blue-500/10 shadow-2xl shadow-blue-500/25'
              : 'border-gray-600 hover:border-blue-400 hover:bg-gray-800/50'
          }`}
        >
          {/* Drag active overlay */}
          {isDragActive && (
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 animate-pulse"></div>
          )}
          
          <input {...getInputProps()} />
          
          {!uploadedFile && (
            <div className="space-y-6 relative z-10">
              <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center animate-float relative">
                <Upload className="h-10 w-10 text-blue-400" />
                {/* Orbiting stars */}
                <div className="absolute -top-2 -right-2 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
              </div>
              <div>
                <p className="text-xl font-medium text-white mb-2">
                  {isDragActive ? 'Drop your file here' : 'Choose a file or drag it here'}
                </p>
                <p className="text-gray-400 text-base">
                  Supports PDF and image files up to 10MB
                </p>
              </div>
              {isDragActive && (
                <div className="flex items-center justify-center space-x-2 text-blue-400 animate-bounce">
                  <Zap className="h-5 w-5 animate-pulse" />
                  <span className="font-medium">Release to upload!</span>
                </div>
              )}
            </div>
          )}
        </div>

        {uploadedFile && (
          <div className="mt-6 p-5 bg-gray-700/50 rounded-xl border border-gray-600/50 animate-slide-up relative overflow-hidden">
            {/* Success particles */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-2 right-2 w-1 h-1 bg-green-400 rounded-full animate-ping"></div>
              <div className="absolute bottom-2 left-2 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-300"></div>
            </div>
            
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gray-600/50 rounded-xl">
                  {getFileIcon(uploadedFile.type)}
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">{uploadedFile.name}</p>
                  <p className="text-gray-300 text-sm">
                    {getFileTypeLabel(uploadedFile.type)} • {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={removeFile}
                className="text-gray-400 hover:text-red-400 transition-colors duration-300 p-2 hover:bg-red-500/20 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className={`mt-6 p-5 rounded-xl animate-slide-up ${
            getErrorType(error) === 'warning' 
              ? 'bg-yellow-500/10 border border-yellow-500/30' 
              : 'bg-red-500/10 border border-red-500/30'
          }`}>
            <div className="flex items-start space-x-3">
              {getErrorIcon(error)}
              <div className="flex-1">
                <p className={`text-sm ${
                  getErrorType(error) === 'warning' ? 'text-yellow-300' : 'text-red-300'
                }`}>
                  {error}
                </p>
                {error.includes('image') && (
                  <div className="mt-2 p-3 bg-gray-800/30 rounded-lg border border-gray-700/30">
                    <div className="flex items-start space-x-2">
                      <Info className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <div className="text-xs text-gray-300">
                        <p className="font-medium mb-1">Tips for better image processing:</p>
                        <ul className="space-y-1 text-gray-400">
                          <li>• Ensure text is clearly visible and high contrast</li>
                          <li>• Avoid blurry or low-resolution images</li>
                          <li>• Use images with dark text on light background</li>
                          <li>• Ensure the image is properly oriented</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {isProcessing && (
          <div className="mt-6 p-5 bg-blue-500/10 border border-blue-500/30 rounded-xl animate-slide-up">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-400"></div>
              <p className="text-blue-300 text-base font-medium">Processing your file...</p>
            </div>
          </div>
        )}
      </div>

      <div className="card bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/20 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #3b82f6 2px, transparent 2px)`,
            backgroundSize: '20px 20px'
          }}></div>
        </div>
        
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2 relative z-10">
          <Zap className="h-5 w-5 text-blue-400" />
          <span>Supported File Types</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
          <div className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 group hover:scale-105">
            <div className="p-3 bg-red-500/20 rounded-xl group-hover:bg-red-500/30 transition-colors duration-300">
              <FileText className="h-7 w-7 text-red-400" />
            </div>
            <div>
              <p className="font-semibold text-white">PDF Documents</p>
              <p className="text-gray-400 text-sm">Text extraction with formatting</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 group hover:scale-105">
            <div className="p-3 bg-blue-500/20 rounded-xl group-hover:bg-blue-500/30 transition-colors duration-300">
              <Image className="h-7 w-7 text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-white">Image Files</p>
              <p className="text-gray-400 text-sm">OCR text recognition</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
