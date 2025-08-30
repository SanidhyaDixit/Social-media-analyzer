# Social Media Content Analyzer

A modern web application that analyzes social media content by extracting text from PDF documents and images using advanced OCR technology. Built with React and Tailwind CSS for a clean, responsive user experience.

## 🚀 Features

### Core Functionality
- **PDF Text Extraction**: Extract text from PDF files while maintaining formatting
- **OCR Image Processing**: Convert scanned documents and images to text using Tesseract.js
- **Drag & Drop Interface**: Intuitive file upload with drag-and-drop support
- **File Validation**: Support for PDF and image files up to 10MB

### Content Analysis
- **Text Statistics**: Word count, character count, sentence count
- **Social Media Metrics**: Hashtag and mention detection
- **Content Insights**: Basic content analysis for engagement optimization

### User Experience
- **Modern UI**: Clean, responsive design built with Tailwind CSS
- **Loading States**: Visual feedback during file processing
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Copy & Download**: Easy text copying and downloading functionality

## 🛠️ Technology Stack

- **Frontend**: React 18 with modern hooks
- **Styling**: Tailwind CSS with custom design system
- **PDF Processing**: PDF.js for text extraction
- **OCR Engine**: Tesseract.js for image-to-text conversion
- **File Handling**: React Dropzone for drag-and-drop functionality
- **Icons**: Lucide React for consistent iconography

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd social-media-content-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.js          # Application header with navigation
│   ├── FileUpload.js      # File upload component with drag-and-drop
│   └── TextExtractor.js   # Text display and analysis component
├── utils/
│   └── textExtraction.js  # PDF and OCR processing utilities
├── App.js                 # Main application component
├── index.js              # React entry point
└── index.css             # Global styles and Tailwind imports
```

## 🔧 Configuration

### Tailwind CSS
The application uses a custom Tailwind configuration with:
- Custom color palette for primary and secondary colors
- Custom animations for smooth transitions
- Responsive design breakpoints
- Component-based utility classes

### PDF.js Worker
PDF processing is configured to use CDN-hosted workers for optimal performance.

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Build the project: `npm run build`
2. Upload the `build` folder to your hosting platform
3. Configure environment variables if needed

## 🔍 Usage

1. **Upload Files**: Drag and drop PDF or image files onto the upload area
2. **Processing**: Wait for text extraction to complete
3. **Analysis**: View extracted text and content statistics
4. **Export**: Copy text to clipboard or download as text file

## 🧪 Testing

The application includes comprehensive error handling and validation:
- File type validation (PDF and image formats)
- File size limits (10MB maximum)
- Processing error handling
- User feedback for all operations

## 📊 Performance Considerations

- **Lazy Loading**: OCR and PDF processing only when needed
- **Worker Management**: Proper cleanup of Tesseract workers
- **Memory Management**: Efficient file handling and processing
- **Responsive Design**: Optimized for various screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for technical assessment purposes.

## 🆘 Support

For technical issues or questions:
- Check the browser console for error messages
- Ensure file formats are supported
- Verify file size is within limits
- Check browser compatibility

---

**Built with ❤️ using React and Tailwind CSS**
