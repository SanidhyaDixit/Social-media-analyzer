import * as pdfjsLib from 'pdfjs-dist';
import { createWorker } from 'tesseract.js';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export const extractTextFromPDF = async (file) => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      const pageText = textContent.items
        .map(item => item.str)
        .join(' ');
      
      fullText += pageText + '\n\n';
    }
    
    return fullText.trim();
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw new Error('Failed to extract text from PDF. Please ensure the file is not corrupted.');
  }
};

export const extractTextFromImage = async (file) => {
  let worker = null;
  
  try {
    // Create a canvas to process the image
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    // Create a promise to handle image loading
    const imageLoadPromise = new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });
    
    // Set up the image source
    img.src = URL.createObjectURL(file);
    
    // Wait for image to load
    await imageLoadPromise;
    
    // Set canvas dimensions
    canvas.width = img.width;
    canvas.height = img.height;
    
    // Draw image to canvas
    ctx.drawImage(img, 0, 0);
    
    // Create worker with better configuration
    worker = await createWorker({
      logger: m => console.log(m), // Optional: for debugging
      errorHandler: e => console.error(e), // Optional: for debugging
    });
    
    // Initialize worker with Hindi + English language support
    await worker.loadLanguage('hin+eng');
    await worker.initialize('hin+eng');
    
    // Set worker parameters for better accuracy with Indian languages
    await worker.setParameters({
      tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,!?@#$%&*()_+-=[]{}|;:\'\"<>?/\\ अआइईउऊएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहक्षत्रज्ञड़ढ़',
      tessedit_pageseg_mode: '1', // Automatic page segmentation
      tessedit_ocr_engine_mode: '3', // Default, based on what is available
    });
    
    // Recognize text from canvas
    const { data: { text } } = await worker.recognize(canvas);
    
    // Clean up
    URL.revokeObjectURL(img.src);
    
    if (!text || text.trim().length === 0) {
      throw new Error('No text could be detected in this image. Please try a different image or ensure the text is clearly visible.');
    }
    
    return text.trim();
    
  } catch (error) {
    console.error('Error extracting text from image:', error);
    
    // Provide more specific error messages
    if (error.message.includes('No text could be detected')) {
      throw error;
    } else if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error occurred while processing the image. Please check your internet connection and try again.');
    } else if (error.message.includes('Worker')) {
      throw new Error('Image processing service is temporarily unavailable. Please try again in a moment.');
    } else {
      throw new Error('Failed to extract text from image. Please ensure the image is clear, readable, and contains visible text.');
    }
  } finally {
    // Always clean up the worker
    if (worker) {
      try {
        await worker.terminate();
      } catch (cleanupError) {
        console.warn('Error cleaning up worker:', cleanupError);
      }
    }
  }
};
