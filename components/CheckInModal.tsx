import React, { useState } from 'react';
import { GeneratedContent, Landmark } from '../types';
import { HippoCharacter } from './HippoCharacter';
import { X, Check, ArrowRight, ArrowLeft, Camera } from 'lucide-react';

interface CheckInModalProps {
  landmark: Landmark;
  content: GeneratedContent;
  onClose: () => void;
}

export const CheckInModal: React.FC<CheckInModalProps> = ({ landmark, content, onClose }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  
  const isCorrect = selectedOption === content.quiz.answerIndex;

  const handleOptionClick = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#F0F9FF] overflow-y-auto animate-slide-in-up">
      {/* --- Full Page Layout --- */}
      
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-4 py-3 border-b border-sky-100 flex items-center justify-between">
        <button 
          onClick={onClose}
          className="flex items-center gap-1 text-sky-600 font-bold hover:bg-sky-50 px-3 py-1.5 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
          返回地图
        </button>
        <span className="font-black text-slate-700 text-lg">{landmark.name}</span>
        <div className="w-20"></div> {/* Spacer for balance */}
      </div>

      <div className="max-w-3xl mx-auto px-4 pb-20 pt-6">
        
        {/* Hero Image / Header */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-sky-200 mb-8 aspect-video md:aspect-[21/9] flex items-center justify-center group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
          
          {/* Floating Emoji */}
          <div className="text-9xl md:text-[10rem] animate-float drop-shadow-2xl z-10">
            {landmark.emoji}
          </div>

          {/* Hippo Character posing */}
          <div className="absolute bottom-0 right-4 md:right-10 z-20 translate-y-1/4 group-hover:translate-y-0 transition-transform duration-500">
             <HippoCharacter size={160} />
          </div>

          {/* Tag */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-sky-600 shadow-sm flex items-center gap-1">
            <Camera size={14} /> 正在游览中
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 border-b-8 border-sky-100 relative">
          
          {/* Hippo Thought Bubble */}
          <div className="absolute -top-6 left-6 md:left-10 bg-yellow-400 text-yellow-900 px-6 py-3 rounded-2xl rounded-bl-none shadow-lg font-bold text-sm md:text-base max-w-[80%] transform -rotate-1">
             "{content.hippoThought}"
          </div>

          <div className="mt-8 mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-4">
              关于这里的故事
            </h2>
            <div className="prose prose-lg text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
              {content.story}
            </div>
          </div>

          {/* Interactive Quiz Section */}
          <div className="bg-[#FFFBEB] rounded-2xl p-6 md:p-8 border-2 border-yellow-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-yellow-400 w-10 h-10 rounded-full flex items-center justify-center text-yellow-900 font-black shadow-sm text-xl">
                ?
              </div>
              <h3 className="font-black text-xl text-slate-800">
                河马小挑战
              </h3>
            </div>
            
            <p className="text-lg font-medium text-slate-700 mb-6">{content.quiz.question}</p>

            <div className="grid gap-3">
              {content.quiz.options.map((option, idx) => {
                let btnClass = "w-full p-4 rounded-xl text-left font-bold transition-all border-2 flex justify-between items-center shadow-sm ";
                
                if (showResult) {
                  if (idx === content.quiz.answerIndex) {
                    btnClass += "bg-emerald-100 border-emerald-400 text-emerald-800 scale-[1.01]";
                  } else if (idx === selectedOption) {
                    btnClass += "bg-rose-100 border-rose-400 text-rose-800 opacity-80";
                  } else {
                    btnClass += "bg-white border-transparent text-slate-300 opacity-50";
                  }
                } else {
                  btnClass += "bg-white border-white hover:border-sky-300 hover:bg-sky-50 text-slate-600 hover:shadow-md";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={showResult}
                    className={btnClass}
                  >
                    <span>{String.fromCharCode(65 + idx)}. {option}</span>
                    {showResult && idx === content.quiz.answerIndex && <Check className="text-emerald-600" />}
                    {showResult && idx === selectedOption && idx !== content.quiz.answerIndex && <X className="text-rose-500" />}
                  </button>
                );
              })}
            </div>

            {/* Result Feedback */}
            {showResult && (
              <div className="mt-8 animate-fade-in-up">
                <div className={`p-5 rounded-2xl mb-6 flex gap-4 ${isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                   <div className="text-3xl">
                     {isCorrect ? '🎉' : '😅'}
                   </div>
                   <div>
                      <p className="font-black text-lg mb-1">{isCorrect ? '回答正确！' : '哎呀，猜错了！'}</p>
                      <p className="text-sm opacity-90 leading-snug">{content.quiz.explanation}</p>
                   </div>
                </div>
                
                <button 
                  onClick={onClose}
                  className="w-full bg-sky-500 hover:bg-sky-400 text-white font-black py-4 px-8 rounded-2xl shadow-lg shadow-sky-200 transition-transform active:scale-95 flex items-center justify-center gap-3 text-lg border-b-4 border-sky-700 active:border-b-0 active:translate-y-1"
                >
                  {isCorrect ? '盖章并继续旅程' : '好吧，继续前进'} <ArrowRight strokeWidth={3} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};