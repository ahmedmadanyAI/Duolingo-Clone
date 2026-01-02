
import React from 'react';
import { Language, ImageSize } from '../types';

interface LanguageSelectorProps {
  onSelect: (lang: Language) => void;
  imageSize: ImageSize;
  onImageSizeChange: (size: ImageSize) => void;
}

const languages = [
  { name: Language.Spanish, flag: '🇪🇸' },
  { name: Language.French, flag: '🇫🇷' },
  { name: Language.German, flag: '🇩🇪' },
  { name: Language.Japanese, flag: '🇯🇵' },
  { name: Language.Italian, flag: '🇮🇹' },
  { name: Language.Korean, flag: '🇰🇷' },
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onSelect, imageSize, onImageSizeChange }) => {
  return (
    <div className="p-6 h-full flex flex-col">
      <h2 className="text-2xl font-extrabold text-gray-700 mb-6">I want to learn...</h2>
      
      <div className="grid grid-cols-1 gap-3 flex-grow overflow-y-auto pr-2 pb-24">
        {languages.map((lang) => (
          <button
            key={lang.name}
            onClick={() => onSelect(lang.name)}
            className="flex items-center p-4 rounded-2xl border-2 border-gray-200 hover:bg-gray-50 transition-all duo-button border-b-4 group"
          >
            <span className="text-3xl mr-4 group-hover:scale-110 transition-transform">{lang.flag}</span>
            <span className="text-lg font-bold text-gray-600">{lang.name}</span>
          </button>
        ))}
      </div>

      {/* Persistent Call-to-Action for Settings */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex flex-col gap-2">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">AI Image Resolution</label>
        <div className="flex bg-gray-100 rounded-xl p-1">
          {Object.values(ImageSize).map((size) => (
            <button
              key={size}
              onClick={() => onImageSizeChange(size)}
              className={`flex-1 py-2 rounded-lg text-sm font-extrabold transition-all ${
                imageSize === size 
                ? 'bg-white text-[#1cb0f6] shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-gray-400 mt-1 italic">Note: Higher resolution requires longer processing.</p>
      </div>
    </div>
  );
};

export default LanguageSelector;
