
import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  Loader2, 
  ArrowRight, 
  X, 
  Navigation,
  ExternalLink,
  Utensils,
  Waves,
  Landmark,
  Bed,
  Trees,
  ShoppingBag,
  Compass,
  Radar
} from 'lucide-react';
import { getTourismRecommendations, searchPlaces } from '../services/geminiService';
import { GroundingSource, MapSource } from '../types';

type SearchMode = 'guide' | 'maps';

interface HeroProps {
  lang: 'id' | 'en';
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<SearchMode>('guide');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [mapResults, setMapResults] = useState<MapSource[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const responseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (aiResponse && responseRef.current) {
      const yOffset = -120; 
      const y = responseRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [aiResponse]);

  const handleAskAI = async () => {
    if (!query) {
      inputRef.current?.focus();
      return;
    }
    
    setIsLoading(true);
    setAiResponse(null);
    setMapResults([]);
    setSources([]);

    try {
      if (mode === 'guide') {
        const result = await getTourismRecommendations(query, lang);
        setAiResponse(result.text);
        setSources(result.sources);
      } else {
        const result = await searchPlaces(query, undefined, lang);
        setAiResponse(result.text);
        setMapResults(result.maps);
      }
    } catch (error) {
      setAiResponse(lang === 'id' ? "Maaf, terjadi gangguan. Coba lagi nanti." : "Sorry, an error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getPlaceStyle = (title: string, snippets?: string[]) => {
    const content = (title + ' ' + (snippets?.join(' ') || '')).toLowerCase();
    if (content.includes('pantai') || content.includes('beach')) 
      return { icon: Waves, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' };
    if (content.includes('makan') || content.includes('kopi')) 
      return { icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100' };
    if (content.includes('hotel')) 
      return { icon: Bed, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100' };
    if (content.includes('museum') || content.includes('budaya')) 
      return { icon: Landmark, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' };
    return { icon: MapPin, color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-100' };
  };

  return (
    <div id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1596402184320-417d7178b2cd?auto=format&fit=crop&q=80&w=2000"
          alt="Lampung"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/80 via-blue-900/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-10 border border-white/30 shadow-2xl animate-float">
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span className="text-[10px] md:text-xs font-extrabold uppercase tracking-[0.3em] text-white">
              AI CULTURAL GUIDE
            </span>
          </div>
          
          <h1 className="text-8xl md:text-[12rem] font-black text-white mb-8 leading-[0.85] tracking-tighter drop-shadow-2xl">
            Lampung
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-100/95 mb-14 leading-relaxed max-w-xl font-medium drop-shadow-md">
            {lang === 'id' 
              ? 'Biarkan AI lokal kami memandu Anda menelusuri kekayaan budaya dan lanskap alam Sumatra.' 
              : "Let our native AI navigate you through Sumatra's richest cultural and natural landscapes."}
          </p>

          <div className="flex flex-col space-y-6 w-full max-w-3xl">
            {/* Search Mode Toggles */}
            <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setMode('guide')}
                  className={`flex items-center space-x-3 px-8 py-4 rounded-[2rem] text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 ${mode === 'guide' ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/30' : 'bg-blue-900/40 text-white/70 hover:text-white backdrop-blur-md border border-white/10'}`}
                >
                  <Compass className="w-5 h-5" />
                  <span>ENCYCLOPEDIA</span>
                </button>
                <button 
                  onClick={() => setMode('maps')}
                  className={`flex items-center space-x-3 px-8 py-4 rounded-[2rem] text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 ${mode === 'maps' ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' : 'bg-blue-900/40 text-white/70 hover:text-white backdrop-blur-md border border-white/10'}`}
                >
                  <MapPin className="w-5 h-5" />
                  <span>DISCOVERY</span>
                </button>
            </div>

            {/* Integrated Search Bar */}
            <div className="relative group rounded-[2.5rem] bg-white/15 backdrop-blur-3xl border border-white/30 transition-all focus-within:bg-white/25 focus-within:ring-8 focus-within:ring-orange-500/10 overflow-hidden shadow-2xl">
              <div className="flex items-center relative">
                <div className="absolute inset-y-0 left-0 pl-8 flex items-center pointer-events-none">
                  {mode === 'guide' ? <Sparkles className="h-7 w-7 text-orange-400" /> : <Navigation className="h-7 w-7 text-blue-400" />}
                </div>
                <input
                  id="ai-search-input"
                  ref={inputRef}
                  type="text"
                  placeholder={mode === 'guide' ? (lang === 'id' ? "Tanya sejarah, budaya, atau tips wisata..." : "Ask about history, culture, or travel tips...") : (lang === 'id' ? "Cari pantai, hotel, atau cafe terdekat..." : "Find beaches, hotels, or cafes nearby...")}
                  className="block w-full pl-20 pr-56 py-8 bg-transparent border-none text-white placeholder:text-white/40 focus:ring-0 text-xl md:text-2xl font-bold"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAskAI()}
                />
                <button
                  onClick={handleAskAI}
                  disabled={isLoading}
                  className={`absolute right-3 px-10 py-5 rounded-[1.8rem] font-black transition-all flex items-center space-x-3 shadow-xl active:scale-95 disabled:opacity-50 ${
                    mode === 'guide' 
                      ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/20' 
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20'
                  }`}
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Search className="w-6 h-6" /> <span className="text-sm">Search</span></>}
                </button>
              </div>
            </div>

            {aiResponse && (
              <div ref={responseRef} className="glass shadow-3xl rounded-[3rem] p-10 text-slate-900 animate-in fade-in slide-in-from-bottom-12 duration-700 border-white/60 max-h-[70vh] overflow-y-auto no-scrollbar scroll-smooth relative mt-6">
                <div className="flex items-center justify-between mb-8 sticky top-0 bg-white/95 backdrop-blur-2xl -mx-10 -mt-10 p-10 rounded-t-[3rem] border-b border-slate-100 z-30">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-2xl ${mode === 'guide' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                      {mode === 'guide' ? <Compass className="w-6 h-6" /> : <Radar className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-black text-blue-950 text-xl uppercase tracking-tight">
                        AI {mode === 'guide' ? 'Guide' : 'Scout'}
                      </h4>
                    </div>
                  </div>
                  <button onClick={() => setAiResponse(null)} className="text-slate-400 hover:text-orange-500 transition-colors p-3 bg-slate-50 rounded-2xl active:scale-90 shadow-sm">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="prose prose-slate max-w-none pt-2">
                  <p className="text-lg md:text-xl leading-relaxed text-slate-700 font-medium whitespace-pre-line">
                    {aiResponse}
                  </p>
                </div>

                {sources.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-5">Sources:</span>
                    <div className="flex flex-wrap gap-3">
                      {sources.map((src, i) => (
                        <a key={i} href={src.uri} target="_blank" rel="noopener noreferrer" className="text-xs bg-slate-50 hover:bg-orange-500 hover:text-white px-5 py-3 rounded-2xl font-bold transition-all inline-flex items-center border border-slate-100">
                          {src.title} <ExternalLink className="w-3.5 h-3.5 ml-3 opacity-30" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {mapResults.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-8">Nearby Locations:</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {mapResults.map((place, idx) => {
                        const style = getPlaceStyle(place.title, place.snippets);
                        const Icon = style.icon;
                        return (
                          <div key={idx} className="bg-white border border-slate-100 p-6 rounded-[2.5rem] hover:border-blue-400 hover:shadow-2xl transition-all duration-500 relative overflow-hidden group/card">
                            <div className="relative z-10">
                              <div className="flex items-start justify-between mb-6">
                                <div className={`w-14 h-14 ${style.bg} ${style.color} rounded-[1.25rem] flex items-center justify-center group-hover/card:scale-110 transition-transform`}>
                                  <Icon className="w-7 h-7" />
                                </div>
                                <a href={place.uri} target="_blank" rel="noopener noreferrer" className="p-3 text-slate-300 hover:text-blue-600 bg-slate-50 rounded-xl transition-all">
                                  <ExternalLink className="w-5 h-5" />
                                </a>
                              </div>
                              <h5 className="font-black text-blue-950 text-xl mb-3 line-clamp-1">{place.title}</h5>
                              <a 
                                href={place.uri} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className={`w-full ${style.bg} ${style.color} hover:bg-blue-600 hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all inline-flex items-center justify-center border ${style.border}`}
                              >
                                <Navigation className="w-4 h-4 mr-3" />
                                Navigate
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
