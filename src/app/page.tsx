"use client";

import { useState } from "react";
import { Upload, ImageIcon, Sparkles, Paintbrush, Eraser, Move, Type, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>("/demo-house.png");
  const [activeTab, setActiveTab] = useState<"text" | "doodle">("text");
  const [selectedElements, setSelectedElements] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  
  const predefinedElements = ["Floor", "Roof", "Walls", "Garden", "Pathway", "Windows"];

  const toggleElement = (element: string) => {
    if (selectedElements.includes(element)) {
      setSelectedElements(selectedElements.filter(e => e !== element));
    } else {
      setSelectedElements([...selectedElements, element]);
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation delay
    setTimeout(() => {
      setIsGenerating(false);
      setResultImage("/demo-house.png"); // Using same image for demo purposes
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          Redesign with <span className="gradient-text">AI Precision</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Upload your home, select elements like the roof or walls using text or drawing, and let our AI models (SAM & SDXL) instantly generate your dream architecture.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column - Tools & Input */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Upload Section */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-400" />
              1. Upload Image
            </h2>
            <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-slate-800/50 transition-all cursor-pointer group">
              <ImageIcon className="w-10 h-10 mx-auto mb-3 text-slate-500 group-hover:text-blue-400 transition-colors" />
              <p className="text-sm font-medium text-slate-300">Drag & drop your photo</p>
              <p className="text-xs text-slate-500 mt-1">or click to browse</p>
            </div>
          </div>

          {/* Masking Tools Section */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Paintbrush className="w-5 h-5 text-violet-400" />
              2. Select Area (Masking)
            </h2>
            
            <div className="flex bg-slate-800/50 p-1 rounded-lg mb-4">
              <button 
                onClick={() => setActiveTab("text")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === "text" ? "bg-slate-700 shadow text-white" : "text-slate-400 hover:text-white"}`}
              >
                Predefined Text
              </button>
              <button 
                onClick={() => setActiveTab("doodle")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === "doodle" ? "bg-slate-700 shadow text-white" : "text-slate-400 hover:text-white"}`}
              >
                Draw Doodle
              </button>
            </div>

            {activeTab === "text" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                <p className="text-xs text-slate-400 mb-2">Click elements for GroundingDINO to detect:</p>
                <div className="flex flex-wrap gap-2">
                  {predefinedElements.map(el => (
                    <button
                      key={el}
                      onClick={() => toggleElement(el)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        selectedElements.includes(el) 
                          ? "bg-blue-500/20 border-blue-500 text-blue-300" 
                          : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500"
                      }`}
                    >
                      {el} {selectedElements.includes(el) && <CheckCircle2 className="inline w-3 h-3 ml-1" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "doodle" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center gap-4 py-2">
                 <button className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors group relative" title="Draw">
                    <Paintbrush className="w-5 h-5 text-slate-300 group-hover:text-white" />
                 </button>
                 <button className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors group relative" title="Erase">
                    <Eraser className="w-5 h-5 text-slate-300 group-hover:text-white" />
                 </button>
                 <button className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors group relative" title="Move">
                    <Move className="w-5 h-5 text-slate-300 group-hover:text-white" />
                 </button>
              </motion.div>
            )}
          </div>

          {/* Style Prompt Section */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Type className="w-5 h-5 text-pink-400" />
              3. Style Prompt
            </h2>
            <textarea 
              className="w-full glass-input p-3 text-sm min-h-[100px] resize-none"
              placeholder="E.g., Transform to modern minimalist style, dark wood panels, warm lighting..."
            />
            <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full mt-4 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-medium py-3 px-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] active:scale-95 flex justify-center items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Magic...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Design
                </>
              )}
            </button>
          </div>

        </div>

        {/* Right Column - Image Viewer */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="glass-card p-2 flex-1 min-h-[500px] relative overflow-hidden group">
            {selectedImage ? (
              <div className="relative w-full h-full min-h-[500px] rounded-lg overflow-hidden bg-slate-900 flex items-center justify-center">
                <Image 
                  src={resultImage || selectedImage} 
                  alt="House Preview" 
                  fill
                  className="object-contain"
                />
                
                {/* Simulated Loading Overlay */}
                {isGenerating && (
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                    <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4" />
                    <p className="text-blue-400 font-medium animate-pulse">Running SAM Model...</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-full min-h-[500px] rounded-lg border-2 border-dashed border-slate-700 flex items-center justify-center text-slate-500">
                Upload an image to start designing
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
