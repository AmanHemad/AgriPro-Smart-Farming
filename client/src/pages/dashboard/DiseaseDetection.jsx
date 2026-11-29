import React, { useState } from 'react';
import { ScanLine, UploadCloud, Info } from 'lucide-react';
import PlaceholderState from '../../components/common/PlaceholderState';

const DiseaseDetection = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [cropType, setCropType] = useState('Paddy (Rice)');

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-neon-400 mb-2">
          <ScanLine className="w-3.5 h-3.5" />
          Module 02 • Reactive Foliar Pathology
        </div>
        <h1 className="text-3xl font-black uppercase text-white tracking-tight">
          Plant Disease Detection (Computer Vision)
        </h1>
        <p className="text-xs text-white/60">
          Upload or capture photos of infected plant foliage to diagnose bacterial, fungal, and viral blights.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upload Interface in Dark Theme */}
        <div className="lg:col-span-5 bg-agri-900 rounded-3xl border border-white/10 p-7 shadow-2xl space-y-5">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Upload Leaf Image</h2>
            <p className="text-xs text-white/50">
              Images will be securely processed and uploaded via Cloudinary storage.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                Crop Variety Being Scanned
              </label>
              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-neon-500"
              >
                <option value="Paddy (Rice)" className="bg-agri-950 text-white">Paddy / Rice (Oryza sativa)</option>
                <option value="Tomato" className="bg-agri-950 text-white">Tomato (Solanum lycopersicum)</option>
                <option value="Potato" className="bg-agri-950 text-white">Potato (Solanum tuberosum)</option>
                <option value="Cotton" className="bg-agri-950 text-white">Cotton (Gossypium)</option>
                <option value="Corn (Maize)" className="bg-agri-950 text-white">Corn / Maize (Zea mays)</option>
                <option value="Wheat" className="bg-agri-950 text-white">Wheat (Triticum)</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-white/20 hover:border-neon-500/60 rounded-3xl p-8 text-center cursor-pointer transition-colors bg-black/30">
              <input
                type="file"
                id="leafImageInput"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="leafImageInput" className="cursor-pointer space-y-3 block">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-neon-400 flex items-center justify-center mx-auto">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <div className="text-xs sm:text-sm font-bold text-white">
                  {selectedFile ? selectedFile.name : 'Click to upload leaf photo or drag & drop'}
                </div>
                <p className="text-[11px] text-white/40">PNG, JPG, or WEBP up to 10MB</p>
              </label>
            </div>

            <button
              disabled={!selectedFile}
              className={`w-full py-3.5 rounded-full font-extrabold text-xs shadow-xl transition-all ${
                selectedFile
                  ? 'bg-neon-500 hover:bg-neon-400 text-agri-950 active:scale-95'
                  : 'bg-white/5 text-white/30 border border-white/10 cursor-not-allowed'
              }`}
            >
              Run Diagnostic Inference
            </button>
          </div>

          <div className="p-4 bg-black/40 border border-white/10 rounded-2xl text-[11px] text-white/60 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-neon-400 shrink-0 mt-0.5" />
            <span>Images are verified and processed on the Python microservice using EfficientNet weights.</span>
          </div>
        </div>

        {/* Placeholder state for ML model */}
        <div className="lg:col-span-7">
          <PlaceholderState
            title="Computer Vision Diagnostic Service Ready"
            description="This feature will be available after model integration. The vision pipeline in ml-service/app/api/v1/endpoints/disease_detection.py is awaiting the trained PyTorch / TensorFlow weights for 38 PlantVillage crop disease classes."
            featureTag="Phase: Pending Model Integration"
            modelArchitecture="EfficientNet-B0 / ResNet-50 Convolutional Neural Network"
            inputsExpected={['Foliar RGB Image (224x224)', 'Crop Species Category', 'Cloudinary Media Asset ID']}
            actionText="Return to Dashboard"
            actionLink="/dashboard"
            icon={ScanLine}
          />
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;
