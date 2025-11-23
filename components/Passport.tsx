import React from 'react';
import { LANDMARKS } from '../constants';
import { HippoCharacter } from './HippoCharacter';
import { X, Trash2 } from 'lucide-react';

interface PassportProps {
  visitedIds: string[];
  onClose: () => void;
  onReset: () => void;
}

export const Passport: React.FC<PassportProps> = ({ visitedIds, onClose, onReset }) => {
  const progress = Math.round((visitedIds.length / LANDMARKS.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#8B4513] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Cover / Left Side */}
        <div className="bg-[#6F370F] p-8 flex flex-col items-center justify-center text-center md:w-1/3 border-b md:border-b-0 md:border-r border-[#5a2d0c]">
          <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mb-4 border-4 border-yellow-600 shadow-inner">
             <HippoCharacter size={70} mood="happy" />
          </div>
          <h2 className="text-yellow-400 font-serif text-2xl font-bold tracking-widest mb-1">PASSPORT</h2>
          <h3 className="text-yellow-200 text-sm tracking-wider uppercase mb-6">Republic of Hippo</h3>
          
          <div className="w-full bg-black/20 rounded-full h-4 mb-2 overflow-hidden border border-white/10">
            <div 
              className="bg-yellow-400 h-full transition-all duration-1000" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-yellow-100 text-xs">{progress}% 完成度</p>
        </div>

        {/* Stamps / Right Side */}
        <div className="bg-[#fdfbf7] p-6 md:p-8 flex-1 overflow-y-auto relative bg-[url('https://www.transparenttextures.com/patterns/paper.png')]">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={24} />
          </button>

          <h2 className="text-2xl font-bold text-slate-800 mb-6 font-serif border-b-2 border-slate-200 pb-2">
            签证盖章页
          </h2>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
            {LANDMARKS.map((landmark) => {
              const isVisited = visitedIds.includes(landmark.id);
              return (
                <div key={landmark.id} className="aspect-square flex flex-col items-center justify-center relative group">
                  {/* Stamp visual */}
                  <div className={`
                    w-16 h-16 rounded-full flex items-center justify-center text-3xl border-4 transition-all duration-500
                    ${isVisited 
                      ? 'border-red-600/60 text-slate-800 rotate-[-12deg] scale-100 opacity-90 shadow-sm' 
                      : 'border-slate-200 text-slate-200 scale-90 border-dashed'
                    }
                  `}>
                    {isVisited ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                         <span className="z-10">{landmark.emoji}</span>
                         {/* Stamp ink effect */}
                         <div className="absolute inset-0 rounded-full border-4 border-red-600 opacity-30 animate-pulse-slow"></div>
                      </div>
                    ) : (
                      <span>?</span>
                    )}
                  </div>
                  <span className={`text-xs mt-2 text-center font-medium ${isVisited ? 'text-slate-700' : 'text-slate-300'}`}>
                    {landmark.name}
                  </span>
                </div>
              );
            })}
          </div>

          {visitedIds.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
              <button 
                onClick={onReset}
                className="text-red-400 text-xs flex items-center gap-1 hover:text-red-600 transition-colors"
              >
                <Trash2 size={14} /> 重置所有进度
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};