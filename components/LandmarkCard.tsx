import React from 'react';
import { Landmark } from '../types';
import { CheckCircle2, Star } from 'lucide-react';

interface LandmarkCardProps {
  landmark: Landmark;
  visited: boolean;
  onClick: () => void;
}

export const LandmarkCard: React.FC<LandmarkCardProps> = ({ landmark, visited, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        group relative text-left transition-all duration-300 w-full h-full
        hover:-translate-y-2 hover:rotate-1
      `}
    >
      {/* Tape effect */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-yellow-200/80 rotate-2 shadow-sm z-20 backdrop-blur-sm"></div>

      {/* Card Body (Polaroid Style) */}
      <div className={`
        bg-white p-4 pb-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-sm border-b-8 border-r-8
        ${visited ? 'border-emerald-100 bg-emerald-50/30' : 'border-slate-100'}
        flex flex-col h-full
      `}>
        {/* Image Area (Emoji placeholder) */}
        <div className={`
          aspect-[4/3] w-full mb-4 flex items-center justify-center text-7xl rounded-sm border-4 border-white shadow-inner
          ${visited ? 'bg-emerald-100' : 'bg-gradient-to-br from-sky-100 to-indigo-50'}
          relative overflow-hidden
        `}>
          <span className="transform group-hover:scale-110 transition-transform duration-500 drop-shadow-md">
            {landmark.emoji}
          </span>
          
          {/* Shine effect */}
          <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
        </div>

        {/* Content */}
        <div className="flex justify-between items-start">
           <div>
             <h3 className="text-xl font-black text-slate-800 group-hover:text-sky-600 transition-colors">
               {landmark.name}
             </h3>
             <div className="flex flex-wrap gap-1 mt-2">
               {landmark.tags.map(tag => (
                 <span key={tag} className="text-[10px] uppercase font-bold text-sky-500 bg-sky-50 px-1.5 py-0.5 rounded">
                   {tag}
                 </span>
               ))}
             </div>
           </div>
           
           {visited ? (
             <div className="text-emerald-500 bg-white p-1 rounded-full shadow-sm animate-pulse-slow">
               <CheckCircle2 size={28} fill="#ecfdf5" />
             </div>
           ) : (
             <div className="text-slate-200 group-hover:text-yellow-400 transition-colors">
               <Star size={24} />
             </div>
           )}
        </div>
        
        <p className="text-xs text-slate-400 mt-3 font-medium line-clamp-2 leading-relaxed">
          {landmark.description}
        </p>
      </div>
    </button>
  );
};