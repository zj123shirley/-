import React, { useState, useEffect } from 'react';
import { Landmark, GameState, GeneratedContent } from './types';
import { LANDMARKS } from './constants';
import { generateLandmarkStory } from './services/geminiService';
import { LandmarkCard } from './components/LandmarkCard';
import { Passport } from './components/Passport';
import { CheckInModal } from './components/CheckInModal'; // Renamed conceptually to DetailPage
import { HippoCharacter } from './components/HippoCharacter';
import { Loader2, BookOpen, Map, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.SELECTING);
  const [visitedLandmarks, setVisitedLandmarks] = useState<string[]>([]);
  const [currentLandmark, setCurrentLandmark] = useState<Landmark | null>(null);
  const [modalContent, setModalContent] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassport, setShowPassport] = useState(false);

  // Load progress
  useEffect(() => {
    const saved = localStorage.getItem('hippo_shanghai_visits');
    if (saved) {
      try {
        setVisitedLandmarks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved progress");
      }
    }
  }, []);

  const handleLandmarkSelect = async (landmark: Landmark) => {
    setCurrentLandmark(landmark);
    setGameState(GameState.TRAVELING);
    setLoading(true);
    setError(null);

    try {
      // Simulate playful travel time
      const [content] = await Promise.all([
        generateLandmarkStory(landmark.name),
        new Promise(resolve => setTimeout(resolve, 2500)) 
      ]);

      if (content) {
        setModalContent(content);
        setGameState(GameState.CHECKING_IN);
      } else {
        throw new Error("河马摄影师去买胶卷了，没带回信息...");
      }
    } catch (err) {
      setError("网络有点慢，河马还在努力跑！请稍后再试。");
      setGameState(GameState.SELECTING);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckInComplete = () => {
    if (currentLandmark && !visitedLandmarks.includes(currentLandmark.id)) {
      const newVisited = [...visitedLandmarks, currentLandmark.id];
      setVisitedLandmarks(newVisited);
      localStorage.setItem('hippo_shanghai_visits', JSON.stringify(newVisited));
    }
    // Return to "Layer 1" (Home)
    setGameState(GameState.SELECTING);
    setCurrentLandmark(null);
    setModalContent(null);
  };

  const resetProgress = () => {
    if(confirm("确定要重新开始旅程吗？所有的旅行印章都会清空哦！")) {
      setVisitedLandmarks([]);
      localStorage.removeItem('hippo_shanghai_visits');
    }
  };

  // --- LAYER 2: TRAVELING STATE ---
  if (gameState === GameState.TRAVELING) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#e0f2fe] relative overflow-hidden font-sans">
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 animate-bounce delay-100 text-6xl opacity-50">☁️</div>
        <div className="absolute bottom-40 right-10 animate-bounce delay-700 text-6xl opacity-50">☁️</div>
        
        <div className="z-10 text-center space-y-6 animate-fade-in">
          <div className="relative inline-block">
             <div className="animate-spin-slow absolute inset-0 rounded-full border-4 border-dashed border-sky-300"></div>
             <HippoCharacter size={180} className="animate-bounce" />
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-black text-sky-600 tracking-wide drop-shadow-sm">
              前往 {currentLandmark?.name}...
            </h2>
            <div className="flex items-center justify-center gap-2 text-sky-500 bg-white/50 py-2 px-4 rounded-full mx-auto w-fit">
              <Loader2 className="animate-spin" size={20} /> 
              <span className="font-bold">河马正在查看地图</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- LAYER 2: DETAIL PAGE (Full Screen) ---
  if (gameState === GameState.CHECKING_IN && currentLandmark && modalContent) {
    return (
      <CheckInModal
        landmark={currentLandmark}
        content={modalContent}
        onClose={handleCheckInComplete}
      />
    );
  }

  // --- LAYER 1: HOME / SELECTING ---
  return (
    <div className="min-h-screen bg-[#FFFBEB] text-slate-800 pb-12 font-sans relative">
      {/* Background decorations */}
      <div className="fixed top-0 left-0 w-full h-64 bg-gradient-to-b from-sky-300 to-transparent pointer-events-none -z-0" />
      
      {/* Header */}
      <header className="sticky top-4 z-30 px-4 mb-8">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-md rounded-full shadow-xl border-4 border-white p-3 flex justify-between items-center">
          <div className="flex items-center gap-3 pl-2">
            <div className="bg-sky-100 rounded-full p-1">
               <HippoCharacter size={45} />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-sky-600 leading-tight">河马旅行记</h1>
              <p className="text-xs text-slate-400 font-bold tracking-wider">SHANGHAI TOUR</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowPassport(true)}
            className="bg-yellow-400 text-yellow-900 hover:bg-yellow-300 px-5 py-2 rounded-full font-bold shadow-md transition transform active:scale-95 flex items-center gap-2 border-b-4 border-yellow-500 active:border-b-0 active:translate-y-1"
          >
            <BookOpen size={20} />
            <span className="hidden sm:inline">旅行护照</span>
            <span className="bg-white/30 px-2 py-0.5 rounded-full text-xs">
              {visitedLandmarks.length}/{LANDMARKS.length}
            </span>
          </button>
        </div>
      </header>

      {/* Hero / Intro */}
      <div className="max-w-4xl mx-auto px-6 mb-10 text-center relative z-10">
        <div className="inline-block relative">
          <Sparkles className="absolute -top-6 -right-6 text-yellow-400 animate-pulse" size={40} />
          <h2 className="text-3xl md:text-4xl font-black text-slate-700 mb-4 drop-shadow-sm">
            准备好去哪玩了吗？
          </h2>
        </div>
        <p className="text-slate-500 font-medium max-w-lg mx-auto bg-white/60 p-4 rounded-xl backdrop-blur-sm">
          <Map className="inline-block w-5 h-5 mr-1 text-sky-500" />
          点击下面的照片，带上河马去打卡上海的标志性景点！
        </p>
      </div>

      {/* Main Grid */}
      <main className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        {error && (
          <div className="bg-red-100 border-2 border-red-400 text-red-600 p-4 mb-8 rounded-2xl shadow-sm text-center font-bold animate-shake">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {LANDMARKS.map((landmark) => (
            <LandmarkCard
              key={landmark.id}
              landmark={landmark}
              visited={visitedLandmarks.includes(landmark.id)}
              onClick={() => handleLandmarkSelect(landmark)}
            />
          ))}
        </div>
      </main>

      {/* Passport Modal (Overlay) */}
      {showPassport && (
        <Passport 
          visitedIds={visitedLandmarks} 
          onClose={() => setShowPassport(false)} 
          onReset={resetProgress}
        />
      )}
    </div>
  );
};

export default App;