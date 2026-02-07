
import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  Loader2, 
  ArrowRight, 
  MousePointer2, 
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
  Locate,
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
  const [isLocating, setIsLocating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const responseRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to response when it appears
  useEffect(() => {
    if (aiResponse && responseRef.current) {
      const yOffset = -100; 
      const y = responseRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [aiResponse]);

  const handleAskAI = async (coords?: { latitude: number; longitude: number }) => {
    if (!query && !coords) {
      inputRef.current?.focus();
      return;
    }
    
    setIsLoading(true);
    setAiResponse(null);
    setMapResults([]);
    setSources([]);

    const defaultGuideQuery = lang === 'id' ? "Apa saja yang menarik di Lampung?" : "What are the highlights of Lampung?";
    const defaultMapQuery = lang === 'id' ? "Tempat menarik terbaik di Lampung" : "Best places to visit in Lampung";

    try {
      if (mode === 'guide') {
        const result = await getTourismRecommendations(query || defaultGuideQuery, lang);
        setAiResponse(result.text);
        setSources(result.sources);
      } else {
        const result = await searchPlaces(query || defaultMapQuery, coords, lang);
        setAiResponse(result.text);
        setMapResults(result.maps);
      }
    } catch (error) {
      setAiResponse(lang === 'id' ? "Maaf, terjadi gangguan koneksi ke AI. Silakan coba sesaat lagi." : "Sorry, there was an AI connection error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocateMe = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLocating(true);
    setMode('maps'); 
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          handleAskAI({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          setIsLocating(false);
          console.warn("Geolocation error:", error);
          const alertMsg = lang === 'id' 
            ? "Izin lokasi diperlukan untuk fitur 'Near Me'. Mencari secara umum..." 
            : "Location permission is required for 'Near Me'. Searching generally...";
          alert(alertMsg);
          handleAskAI();
        },
        { timeout: 10000 }
      );
    } else {
      setIsLocating(false);
      handleAskAI();
    }
  };

  const getPlaceStyle = (title: string, snippets?: string[]) => {
    const content = (title + ' ' + (snippets?.join(' ') || '')).toLowerCase();
    if (content.includes('pantai') || content.includes('beach') || content.includes('pulau')) 
      return { icon: Waves, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' };
    if (content.includes('makan') || content.includes('restoran') || content.includes('cafe') || content.includes('kopi')) 
      return { icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100' };
    if (content.includes('hotel') || content.includes('resort') || content.includes('penginapan')) 
      return { icon: Bed, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100' };
    if (content.includes('museum') || content.includes('budaya') || content.includes('landmark')) 
      return { icon: Landmark, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' };
    if (content.includes('taman') || content.includes('hutan') || content.includes('nasional')) 
      return { icon: Trees, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100' };
    if (content.includes('pasar') || content.includes('mall') || content.includes('oleh-oleh')) 
      return { icon: ShoppingBag, color: 'text-pink-500', bg: 'bg-pink-50', border: 'border-pink-100' };
    return { icon: MapPin, color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-100' };
  };

  return (
    <div id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1596402184320-417d7178b2cd?auto=format&fit=crop&q=80&w=2000"
          alt="Lampung"
          className="w-full h-full object-cover transition-transform duration-[10000ms] hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-blue-900/60 to-transparent"></div>
      </div>

      {mode === 'maps' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-20">
          <div className="absolute inset-0 border border-blue-400 rounded-full animate-ping opacity-40"></div>
          <div className="absolute inset-0 border border-blue-400 rounded-full animate-ping opacity-20" style={{ animationDelay: '1s' }}></div>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 glass px-5 py-2.5 rounded-full mb-8 animate-float border-white/40 shadow-xl">
            {mode === 'guide' ? <Sparkles className="w-4 h-4 text-orange-400" /> : <Radar className="w-4 h-4 text-blue-400 animate-pulse" />}
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-white">
              {mode === 'guide' ? (lang === 'id' ? 'Panduan Budaya AI' : 'AI Cultural Guide') : (lang === 'id' ? 'Pemantau Lokasi AI' : 'AI Location Scout')}
            </span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black text-white mb-8 leading-[0.85] tracking-tighter">
            Lampung <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 animate-gradient-x">
              {lang === 'id' ? 'Tanpa Batas.' : 'Unbound.'}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-100/90 mb-12 leading-relaxed max-w-xl font-medium">
            {lang === 'id' 
              ? 'Biarkan AI lokal kami memandu Anda menelusuri kekayaan budaya dan lanskap alam Sumatra.' 
              : "Let our native AI navigate you through Sumatra's richest cultural and natural landscapes."}
          </p>

          <div className="flex flex-col space-y-8 w-full max-w-3xl">
            <div className="flex items-center space-x-3 z-20">
              <div className="flex bg-black/50 backdrop-blur-2xl rounded-3xl p-1.5 border border-white/10 shadow-2xl">
                <button 
                  onClick={() => setMode('guide')}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'guide' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                >
                  <Compass className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Ensiklopedia' : 'Encyclopedia'}</span>
                </button>
                <button 
                  onClick={() => setMode('maps')}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'maps' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                >
                  <MapPin className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Penjelajahan' : 'Discovery'}</span>
                </button>
              </div>

              <button 
                onClick={handleLocateMe}
                disabled={isLocating}
                className="group flex items-center space-x-2 px-6 py-4.5 rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-2xl backdrop-blur-md active:scale-95 disabled:opacity-50"
              >
                {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Locate className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />}
                <span>{isLocating ? (lang === 'id' ? 'Mencari...' : 'Locating...') : (lang === 'id' ? 'Sekitar Saya' : 'Near Me')}</span>
              </button>
            </div>

            <div className="relative group rounded-[2.5rem] bg-white/15 backdrop-blur-3xl border border-white/30 transition-all focus-within:bg-white/25 focus-within:ring-8 focus-within:ring-orange-500/15 overflow-hidden shadow-2xl z-10">
              <div className="flex items-center relative">
                <div className="absolute inset-y-0 left-0 pl-8 flex items-center pointer-events-none">
                  {mode === 'guide' ? <Sparkles className="h-7 w-7 text-orange-400" /> : <Navigation className="h-7 w-7 text-blue-400" />}
                </div>
                <input
                  id="ai-search-input"
                  ref={inputRef}
                  type="text"
                  placeholder={mode === 'guide' ? (lang === 'id' ? "Tanya sejarah, budaya, atau tips wisata..." : "Ask about history, culture, or travel tips...") : (lang === 'id' ? "Cari pantai, hotel, atau cafe terdekat..." : "Find beaches, hotels, or cafes nearby...")}
                  className="block w-full pl-20 pr-40 py-8 bg-transparent border-none text-white placeholder:text-white/50 focus:ring-0 text-xl md:text-2xl font-bold"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAskAI()}
                />
                <button
                  onClick={() => handleAskAI()}
                  disabled={isLoading}
                  className={`absolute right-4 px-10 py-5 rounded-[1.5rem] font-black transition-all flex items-center space-x-2 shadow-2xl active:scale-95 disabled:opacity-50 ${
                    mode === 'guide' 
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/30' 
                      : 'bg-blue-600 text-white shadow-blue-600/30'
                  }`}
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Search className="w-5 h-5" /> <span>{lang === 'id' ? 'Cari' : 'Search'}</span></>}
                </button>
              </div>
            </div>

            {aiResponse && (
              <div ref={responseRef} className="glass shadow-3xl rounded-[3rem] p-10 text-slate-900 animate-in fade-in slide-in-from-bottom-12 duration-700 border-white/60 max-h-[70vh] overflow-y-auto no-scrollbar scroll-smooth">
                <div className="flex items-center justify-between mb-8 sticky top-0 bg-white/95 backdrop-blur-2xl -mx-10 -mt-10 p-10 rounded-t-[3rem] border-b border-slate-100 z-30">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-2xl ${mode === 'guide' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                      {mode === 'guide' ? <Compass className="w-6 h-6" /> : <Radar className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-black text-blue-950 text-xl uppercase tracking-tight">
                        AI {mode === 'guide' ? (lang === 'id' ? 'Panduan' : 'Guide') : (lang === 'id' ? 'Pemantau' : 'Scout')}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                        {lang === 'id' ? 'Sumber' : 'Grounding'}: {mode === 'guide' ? 'Google Search' : 'Google Maps'}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setAiResponse(null)} className="text-slate-400 hover:text-orange-500 transition-colors p-3 bg-slate-50 rounded-2xl active:scale-90 shadow-sm">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="prose prose-slate max-w-none pt-2">
                  <p className="text-lg md:text-xl leading-relaxed text-slate-700 font-medium whitespace-pre-line selection:bg-orange-100">
                    {aiResponse}
                  </p>
                </div>

                {sources.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-5">{lang === 'id' ? 'Dasar Riset:' : 'Research Foundations:'}</span>
                    <div className="flex flex-wrap gap-3">
                      {sources.map((src, i) => (
                        <a
                          key={i}
                          href={src.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group text-xs bg-slate-50 hover:bg-orange-500 hover:text-white px-5 py-3 rounded-2xl font-bold transition-all inline-flex items-center border border-slate-100 hover:border-orange-500 shadow-sm"
                        >
                          {src.title} 
                          <ExternalLink className="w-3.5 h-3.5 ml-3 opacity-30 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {mapResults.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-8">{lang === 'id' ? 'Lokasi yang Ditemukan:' : 'Discovered Locations:'}</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                      {mapResults.map((place, idx) => {
                        const style = getPlaceStyle(place.title, place.snippets);
                        const Icon = style.icon;
                        return (
                          <div key={idx} className="bg-white border border-slate-100 p-6 rounded-[2.5rem] group/card hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 relative overflow-hidden">
                            <div className={`absolute -right-6 -top-6 w-24 h-24 ${style.bg} rounded-full opacity-0 group-hover/card:opacity-100 transition-all duration-700 -z-0`}></div>
                            <div className="relative z-10">
                              <div className="flex items-start justify-between mb-6">
                                <div className={`w-14 h-14 ${style.bg} ${style.color} rounded-[1.25rem] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-sm`}>
                                  <Icon className="w-7 h-7" />
                                </div>
                                <a href={place.uri} target="_blank" rel="noopener noreferrer" className="p-3 text-slate-300 hover:text-blue-600 bg-slate-50 rounded-xl transition-all hover:bg-white">
                                  <ExternalLink className="w-5 h-5" />
                                </a>
                              </div>
                              <h5 className="font-black text-blue-950 text-xl mb-3 line-clamp-1 tracking-tight">{place.title}</h5>
                              {place.snippets && place.snippets[0] && (
                                <p className="text-xs text-slate-500 line-clamp-2 italic mb-6 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                  "{place.snippets[0]}"
                                </p>
                              )}
                              <a 
                                href={place.uri} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className={`w-full ${style.bg} ${style.color} hover:bg-blue-600 hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all inline-flex items-center justify-center border ${style.border} group-hover/card:border-blue-600 active:scale-95`}
                              >
                                <Navigation className="w-4 h-4 mr-3" />
                                {lang === 'id' ? 'Mulai Navigasi' : 'Start Navigation'}
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                <div className="h-10 md:hidden"></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <button 
        className="hidden md:flex absolute bottom-12 left-1/2 -translate-x-1/2 flex-col items-center text-white/30 hover:text-white transition-colors animate-bounce cursor-pointer group z-20" 
        onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] mb-3 opacity-0 group-hover:opacity-100 transition-opacity">{lang === 'id' ? 'Eksplorasi' : 'Explore'}</span>
        <MousePointer2 className="w-8 h-8 rotate-180" />
      </button>
    </div>
  );
};

export default Hero;
