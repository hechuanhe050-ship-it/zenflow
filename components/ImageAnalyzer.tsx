import React, { useState, useRef } from 'react';
import { analyzeImageWithGenAI } from '../services/geminiService';

const ImageAnalyzer: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Extract proper base64 content and mime type
        // Format: data:image/jpeg;base64,/9j/4AAQSk...
        setSelectedImage(base64String);
        setMimeType(file.type);
        setAnalysis(null); // Reset previous analysis
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      // The API expects just the base64 data, remove the prefix
      const base64Data = selectedImage.split(',')[1];
      const result = await analyzeImageWithGenAI(base64Data, mimeType);
      setAnalysis(result);
    } catch (error) {
      console.error("Analysis failed:", error);
      setAnalysis("无法分析此图像，请重试。");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6 flex flex-col items-center max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl text-zen-800 mb-2">慧眼识图</h2>
        <p className="text-zen-600 text-sm">
          上传造像、经文或佛坛照片，获取指引。
        </p>
      </div>

      <div className="w-full bg-white rounded-xl shadow-sm border border-zen-200 overflow-hidden mb-6">
        {selectedImage ? (
          <div className="relative">
            <img 
              src={selectedImage} 
              alt="Upload preview" 
              className="w-full h-64 object-cover"
            />
            <button 
              onClick={() => {
                setSelectedImage(null);
                setAnalysis(null);
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
              className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
            >
              ✕
            </button>
          </div>
        ) : (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="h-64 flex flex-col items-center justify-center bg-zen-50 hover:bg-zen-100 cursor-pointer transition-colors border-2 border-dashed border-zen-300 m-4 rounded-lg"
          >
            <span className="text-4xl mb-2">📷</span>
            <span className="text-zen-500 font-semibold">点击上传图片</span>
          </div>
        )}
      </div>

      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleImageSelect}
        accept="image/*"
        className="hidden"
      />

      {selectedImage && !analysis && (
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="w-full bg-zen-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-zen-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all mb-6"
        >
          {isAnalyzing ? "参悟中..." : "开始解析"}
        </button>
      )}

      {isAnalyzing && !analysis && (
        <div className="flex flex-col items-center my-8 text-zen-500">
          <div className="w-10 h-10 border-4 border-zen-300 border-t-zen-600 rounded-full animate-spin mb-4"></div>
          <p>正在细观法相...</p>
        </div>
      )}

      {analysis && (
        <div className="w-full bg-zen-50 p-6 rounded-xl border border-zen-200 shadow-sm animate-fade-in">
          <h3 className="font-serif text-lg font-bold text-zen-800 mb-4 border-b border-zen-200 pb-2">开示</h3>
          <p className="text-zen-900 whitespace-pre-wrap leading-relaxed">{analysis}</p>
        </div>
      )}
    </div>
  );
};

export default ImageAnalyzer;