
import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Search, 
  Navigation, 
  ExternalLink, 
  Loader2, 
  Sparkles, 
  Map as MapIcon,
  Utensils,
  Waves,
  Landmark,
  Bed,
  Trees,
  ShoppingBag,
  Info,
  Coffee,
  Camera,
  Compass
} from 'lucide-react';
import { searchPlaces } from '../services/geminiService';
import { MapSource } from '../types';

interface MapExplorerProps {
  externalQuery?: string | null;
  onQueryHandled?: () => void;
}

const MapExplorer: React.FC<MapExplorerProps> = ({ externalQuery, onQueryHandled }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ text: string; maps: MapSource[] } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  // Listen for external search requests (e.g., from destinations or events)
  useEffect(() => {
    if (externalQuery) {
      setQuery(externalQuery);
      handleSearch(undefined, externalQuery);
      if (onQueryHandled) onQueryHandled();
    }
  }, [externalQuery]);

  const handleSearch = async (userLocation?: { latitude: number; longitude: number }, overrideQuery?: string) => {
    const activeQuery = overrideQuery || query;
    if (!activeQuery && !userLocation) return;
    
    setIsLoading(true);
    const result = await searchPlaces(activeQuery || "Tempat menarik di sekitar", userLocation);
    setResults(result);
    setIsLoading(false);
  };

  const handleMarkerClick = (index: number) => {
    setClickedIndex(index);
    setTimeout(() => setClickedIndex(null), 800);
  };

  const detectLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          handleSearch({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        () => {
          setIsLocating(false);
          alert("Could not detect location. Please search manually.");
          handleSearch();
        }
      );
    } else {
      setIsLocating(false);
      handleSearch();
    }
  };

  const getPlaceStyle = (title: string, snippets?: string[]) => {
    const content = (title + ' ' + (snippets?.join(' ') || '')).toLowerCase();
    
    if (content.includes('pantai') || content.includes('beach') || content.includes('pulau') || content.includes('island')) {
      return { icon: Waves, color: 'text-sky-500', bg: 'bg-sky-50', border: 'border-sky-100', glow: 'shadow-sky-500/20', label: 'Beach & Coastal', activeGlow: 'ring-sky-400' };
    }
    if (content.includes('kopi') || content.includes('coffee') || content.includes('cafe')) {
      return { icon: Coffee, color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-100', glow: 'shadow-orange-700/20', label: 'Coffee & Chill', activeGlow: 'ring-orange-400' };
    }
    if (content.includes('makan') || content.includes('restoran') || content.includes('kuliner')) {
      return { icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100', glow: 'shadow-orange-500/20', label: 'Dining', activeGlow: 'ring-orange-400' };
    }
    if (content.includes('hotel') || content.includes('resort') || content.includes('villa')) {
      return { icon: Bed, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100', glow: 'shadow-indigo-500/20', label: 'Accommodation', activeGlow: 'ring-indigo-400' };
    }
    if (content.includes('museum') || content.includes('budaya') || content.includes('monumen') || content.includes('landmark')) {
      return { icon: Landmark, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100', glow: 'shadow-amber-500/20', label: 'Culture & Landmark', activeGlow: 'ring-amber-400' };
    }
    if (content.includes('taman') || content.includes('nasional') || content.includes('hutan')) {
      return { icon: Trees, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100', glow: 'shadow-emerald-500/20', label: 'Nature & Parks', activeGlow: 'ring-emerald-400' };
    }
    return { icon: MapPin, color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-100', glow: 'shadow-slate-500/10', label: 'Point of Interest', activeGlow: 'ring-slate-400' };
  };

  return (
    <section id="map-discovery" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <Compass className="w-4 h-4 animate-spin-slow" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Map Explorer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-blue-950 mb-6 tracking-tight">
            Find Your Way in <span className="text-orange-500">Lampung</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Discover local hotspots, landmarks, and hidden gems with our AI-powered discovery engine.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-[3rem] shadow-xl shadow-blue-900/5 border border-slate-100 sticky top-32">
              <div className="relative mb-6">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Ask about specific places..."
                  className="block w-full pl-14 pr-5 py-4 bg-slate-50 border-none rounded-2xl text-slate-700 placeholder:text-slate-400 focus:ring-4 focus:ring-orange-500/10 transition-all font-bold text-base"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleSearch()}
                  disabled={isLoading}
                  className="bg-blue-900 text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center space-x-2 shadow-lg shadow-blue-900/20 active:scale-95 disabled:opacity-50 transition-all"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>Ask AI</span>
                </button>
                <button
                  onClick={detectLocation}
                  disabled={isLocating || isLoading}
                  className="bg-slate-100 text-slate-700 py-4 rounded-2xl font-black text-sm flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-50 transition-all"
                >
                  {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
                  <span>Near Me</span>
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-50">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Popular Searches</h4>
                <div className="flex flex-wrap gap-2">
                  {['Beach', 'Kopi Lampung', 'Masjid Terapung', 'Oleh-oleh'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => { setQuery(tag); handleSearch(); }}
                      className="px-4 py-2 bg-slate-50 hover:bg-orange-50 text-slate-500 hover:text-orange-600 rounded-xl text-xs font-bold border border-slate-100 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {!results && !isLoading && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8 relative">
                   <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20"></div>
                   <MapIcon className="w-10 h-10 text-slate-300 relative z-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-400">Discover Destinations</h3>
                <p className="text-slate-300 max-w-xs mx-auto mt-3 font-bold uppercase tracking-widest text-[10px]">Your search results will appear here</p>
              </div>
            )}

            {isLoading && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 bg-white rounded-[3rem]">
                <div className="relative mb-8">
                   <Loader2 className="w-16 h-16 text-orange-500 animate-spin" />
                   <Sparkles className="w-6 h-6 text-orange-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <h3 className="text-2xl font-black text-blue-950">Navigating Lampung...</h3>
                <p className="text-slate-400 mt-2 font-medium">Finding the best markers for your journey</p>
              </div>
            )}

            {results && !isLoading && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-700">
                <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-bl-[5rem] -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-700"></div>
                  <div className="relative z-10">
                    <div className="flex items-center mb-6">
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl mr-4">
                         <Info className="w-6 h-6" />
                      </div>
                      <h3 className="font-black text-blue-950 text-2xl tracking-tight">Discovery Intelligence</h3>
                    </div>
                    <p className="text-slate-600 text-lg font-medium leading-relaxed whitespace-pre-line">
                      {results.text}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-12">
                  {results.maps.map((place, idx) => {
                    const style = getPlaceStyle(place.title, place.snippets);
                    const CategoryIcon = style.icon;
                    const isClicked = clickedIndex === idx;

                    return (
                      <div 
                        key={idx} 
                        onClick={() => handleMarkerClick(idx)}
                        className={`bg-white p-8 rounded-[2.5rem] border-2 ${style.border} shadow-sm hover:shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col h-full cursor-pointer ${isClicked ? 'scale-[1.02]' : ''}`}
                      >
                        <div className={`absolute -right-6 -top-6 w-32 h-32 ${style.bg} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-0`}></div>
                        
                        <div className="relative z-10 flex flex-col h-full">
                          <div className="flex items-start justify-between mb-8">
                            <div className="relative">
                               <div className={`absolute inset-0 ${style.bg} ${style.glow} rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
                               <div className={`w-16 h-16 ${style.bg} ${style.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-sm border ${style.border} relative z-10 ${isClicked ? `ring-4 ${style.activeGlow} animate-pulse` : ''}`}>
                                  <CategoryIcon className={`w-8 h-8 ${isClicked ? 'animate-bounce' : ''}`} />
                               </div>
                               <div className={`w-3 h-3 ${style.bg} rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2 border-r border-b ${style.border} group-hover:translate-y-1 transition-transform`}></div>
                            </div>
                            
                            <a 
                              href={place.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="p-3.5 text-slate-300 hover:text-blue-900 bg-slate-50 rounded-2xl transition-all hover:bg-white hover:shadow-lg active:scale-90"
                            >
                              <ExternalLink className="w-5 h-5" />
                            </a>
                          </div>
                          
                          <div className="mb-4">
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${style.color} mb-2 block`}>
                              {style.label}
                            </span>
                            <h4 className="font-black text-blue-950 text-xl mb-3 leading-tight tracking-tight group-hover:text-blue-900 transition-colors">{place.title}</h4>
                          </div>

                          {place.snippets && place.snippets.length > 0 && (
                            <div className="flex-1">
                               <p className="text-sm text-slate-500 font-medium line-clamp-3 italic leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 group-hover:bg-white transition-colors">
                                 "{place.snippets[0]}"
                               </p>
                            </div>
                          )}
                          
                          <a 
                            href={place.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkerClick(idx);
                            }}
                            className={`mt-8 w-full ${style.bg} ${style.color} hover:bg-blue-900 hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all inline-flex items-center justify-center border ${style.border} active:scale-95 shadow-sm group-hover:shadow-md`}
                          >
                            <Navigation className={`w-4 h-4 mr-3 ${isClicked ? 'animate-spin' : ''}`} />
                            Navigate to Marker
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapExplorer;
