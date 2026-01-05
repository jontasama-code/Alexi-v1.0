
import React, { useState } from 'react';
import { analyzeImageWithAlexi } from '../services/geminiService';

const VisionView: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [prompt, setPrompt] = useState('What do you think of this? Be honest.');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage || isLoading) return;

    setIsLoading(true);
    setAnalysis('');
    try {
      const result = await analyzeImageWithAlexi(selectedImage, prompt);
      if (result) {
        setAnalysis(result);
      }
    } catch (error) {
      setAnalysis("Something went wrong. My eyes are tired or something.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl border border-white/10">
        <h3 className="alexi-font text-3xl mb-4 italic">Analyze Reality</h3>
        <p className="text-gray-400 text-sm mb-6">Send me a photo. I'll tell you exactly what I see, Alexi-style.</p>
        
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5 border-2 border-dashed border-white/10 group cursor-pointer">
              {selectedImage ? (
                <>
                    <img src={selectedImage} alt="Upload" className="w-full h-full object-cover" />
                    <button 
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-4 right-4 bg-black/60 text-white w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md"
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </>
              ) : (
                <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer">
                  <i className="fa-solid fa-camera text-3xl mb-2 text-white/20"></i>
                  <span className="text-sm text-white/40">Drop a file or click to upload</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              )}
            </div>
          </div>

          <div className="flex-1 flex flex-col space-y-4">
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask me something about the photo..."
                className="w-full bg-white/5 rounded-xl p-4 text-sm border border-white/10 outline-none focus:border-white/30 h-32 resize-none"
            />
            <button
                onClick={handleAnalyze}
                disabled={!selectedImage || isLoading}
                className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {isLoading ? (
                    <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                        <span>Thinking...</span>
                    </>
                ) : (
                    <>
                        <i className="fa-solid fa-bolt"></i>
                        <span>ANALYZE</span>
                    </>
                )}
            </button>
          </div>
        </div>
      </div>

      {analysis && (
        <div className="glass-panel p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="flex items-center gap-2 mb-4 text-white/60 text-xs tracking-widest uppercase">
             <i className="fa-solid fa-comment-dots"></i>
             <span>Alexi's Verdict</span>
           </div>
           <div className="text-white/90 leading-relaxed alexi-font text-2xl">
             "{analysis}"
           </div>
        </div>
      )}
    </div>
  );
};

export default VisionView;
