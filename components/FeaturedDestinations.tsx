
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Star, MapPin, X, Sparkles, ChevronLeft, ChevronRight, Share2, Check, ZoomIn, ZoomOut, Calendar, Ticket, Wand2, Loader2, Info, ArrowRight, ExternalLink, Maximize2 } from 'lucide-react';
import { Destination, Review } from '../types';
import ReviewSystem from './ReviewSystem';
import { getTourismRecommendations } from '../services/geminiService';

interface FeaturedDestinationsProps {
  onMapRequest?: (query: string) => void;
  onBookRequest?: (location: string) => void;
}

const DESTINATIONS: Destination[] = [
  {
    id: 'd1',
    name: 'Way Kambas National Park',
    description: 'The iconic elephant conservation center set in a sprawling lowland rainforest. Home to the endangered Sumatran rhinoceros and elephants.',
    category: 'Wildlife',
    imageUrl: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/43/a3/b6/elephant-the-baby.jpg?w=700&h=-1&s=1',
    imageUrls: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/43/a3/b6/elephant-the-baby.jpg?w=700&h=-1&s=1',
      'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepjXsQiI4fXDwjhjdL0nK3LGjeXF7CNbUV4Q_RW7HVGewceufliN9LS7bHl2kZt5Xss_KEfgCAi7et5xsSXjZT5p9-FPBiMzIHB-Bo-UnVAgl-RYWsXu_KzceNpnNAmO2Lhiuth=w135-h156-n-k-no',
      'https://images.unsplash.com/photo-1581007871115-f14bc016e0a4?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8
  },
  {
    id: 'd2',
    name: 'Pahawang Island',
    description: 'Paradise for snorkelers with crystal clear waters and colorful clownfish colonies. Known for its underwater temple and scenic sunsets.',
    category: 'Beach',
    imageUrl: 'https://media-cdn.tripadvisor.com/media/photo-s/0f/38/ff/b6/underwater-cukuh-bedil.jpg',
    imageUrls: [
      'https://media-cdn.tripadvisor.com/media/photo-s/0f/38/ff/b6/underwater-cukuh-bedil.jpg',
      'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoagv-D5yihJKUlTAqYZEv87T9bo9RBTPM4r2WFp57-TKsZ-3y8CfKvkkPEAztrfrL0w9RW_U12eM3CE4kpWce4qLQX_Fwx3pqGLYKVUesowr9685nAL4Qd3SZRSEQWDk8hEOaF=s294-w294-h220-k-no',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.9
  },
  {
    id: 'd3',
    name: 'Kiluan Bay',
    description: 'Witness hundreds of dolphins dancing in the wild sea of Lampung Bay. A hidden gem for nature photographers.',
    category: 'Wildlife',
    imageUrl: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/b5/d6/b6/teluk-kiluan.jpg?w=700&h=400&s=1',
    imageUrls: [
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/b5/d6/b6/teluk-kiluan.jpg?w=700&h=400&s=1',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.7
  },
  {
    id: 'd4',
    name: 'Gigi Hiu Beach',
    description: 'Breathtaking shark-teeth-like rock formations on the coast. Perfect for sunset watching and dramatic landscape shots.',
    category: 'Beach',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    imageUrls: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.6
  }
];

const MOCK_REVIEWS: Record<string, Review[]> = {
  'd1': [
    { id: '1', targetId: 'd1', author: 'Ahmad S.', rating: 5, comment: 'Incredible experience seeing the elephants in their natural habitat!', date: '12 May 2024' },
    { id: '2', targetId: 'd1', author: 'Sarah L.', rating: 4, comment: 'The guide was very informative, definitely coming back.', date: '05 May 2024' }
  ],
  'd2': [
    { id: '3', targetId: 'd2', author: 'Kevin J.', rating: 5, comment: 'Best snorkeling spot in Sumatra, hands down!', date: '20 May 2024' }
  ]
};

const ImageCarousel: React.FC<{ images: string[] }> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const [touchStartDist, setTouchStartDist] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const next = useCallback(() => {
    if (scale > 1) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length, scale]);

  const prev = useCallback(() => {
    if (scale > 1) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length, scale]);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') setScale(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [next, prev]);

  // Pinch-to-Zoom Logic
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
      setTouchStartDist(dist);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartDist > 0) {
      const currentDist = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY
      );
      const newScale = Math.min(Math.max(1, (currentDist / touchStartDist) * scale), 3);
      setScale(newScale);
    }
  };

  const handleTouchEnd = () => {
    setTouchStartDist(0);
    if (scale < 1.1) setScale(1);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden group/carousel select-none bg-slate-900"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div 
        className="flex transition-transform duration-700 cubic-bezier(0.2, 0, 0, 1) h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="w-full h-full flex-shrink-0 relative overflow-hidden flex items-center justify-center">
            <img 
              src={src} 
              className={`w-full h-full object-cover transition-transform duration-200 ease-out ${scale > 1 ? 'z-50' : ''}`} 
              style={{ transform: i === currentIndex ? `scale(${scale})` : 'scale(1)' }}
              alt={`View ${i + 1}`} 
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Modern UI Overlays */}
      <div className="absolute top-6 left-6 z-20 flex items-center space-x-2">
        {scale > 1 && (
          <div className="glass px-3 py-1.5 rounded-xl text-[10px] font-black text-orange-500 uppercase tracking-widest flex items-center animate-in fade-in zoom-in-90">
             <Maximize2 className="w-3 h-3 mr-2" />
             Zoom: {scale.toFixed(1)}x
          </div>
        )}
      </div>

      {/* Pagination Pills */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all duration-500 ${currentIndex === i ? 'w-8 bg-white shadow-lg shadow-white/20' : 'w-2 bg-white/30'}`}
          />
        ))}
      </div>

      {images.length > 1 && scale === 1 && (
        <div className="hidden md:block">
          <button 
            onClick={(e) => { e.stopPropagation(); prev(); }} 
            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full glass text-blue-950 opacity-0 group-hover/carousel:opacity-100 transition-all active:scale-90 hover:bg-white z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); next(); }} 
            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full glass text-blue-950 opacity-0 group-hover/carousel:opacity-100 transition-all active:scale-90 hover:bg-white z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

const FeaturedDestinations: React.FC<FeaturedDestinationsProps> = ({ onMapRequest, onBookRequest }) => {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const [aiPreference, setAiPreference] = useState<string>('Beach Seeker');
  const [aiResult, setAiResult] = useState<{ text: string; sources: any[] } | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const preferences = [
    { label: 'Beach Seeker', icon: '🏖️' },
    { label: 'Wildlife Explorer', icon: '🐘' },
    { label: 'Culture Enthusiast', icon: '🎭' },
    { label: 'Foodie', icon: '☕' }
  ];

  const fetchAiSuggestions = async (pref: string) => {
    setIsAiLoading(true);
    setAiPreference(pref);
    try {
      const query = `Recommend 3 unique and lesser-known hidden gems in Lampung for a ${pref}. Explain why they are special.`;
      const result = await getTourismRecommendations(query, 'en');
      setAiResult(result);
    } catch (error) {
      console.error("AI Suggestion failed:", error);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleShare = async (e: React.MouseEvent, dest: Destination) => {
    e.stopPropagation();
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `Ayo Ke Lampung: ${dest.name}`, text: dest.description, url: shareUrl });
      } catch (err) { console.error('Error sharing:', err); }
    } else {
      navigator.clipboard.writeText(shareUrl);
      setCopiedId(dest.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section id="destinations" className="py-24 bg-white reveal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Official Partner of Traveloka
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-blue-900 mb-6 tracking-tighter">Handpicked <br className="md:hidden" /><span className="text-orange-500">Gems</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium text-lg">Curated explorations from the volcanic peaks to the crystal deeps of the Lampung archipelago.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {DESTINATIONS.map((dest) => (
            <div 
              key={dest.id} 
              onClick={() => setSelectedDest(dest)}
              className="group relative cursor-pointer overflow-hidden rounded-[3rem] h-[600px] border border-slate-100 shadow-2xl shadow-blue-900/5 hover:shadow-orange-900/10 transition-all duration-700 hover:-translate-y-3"
            >
              <img src={dest.imageUrl} alt={dest.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/20 to-transparent opacity-90"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-orange-500 px-4 py-1.5 rounded-full text-white text-[10px] font-black uppercase tracking-widest">{dest.category}</span>
                  <div className="flex items-center text-yellow-400 bg-white/10 backdrop-blur-xl px-3 py-1.5 rounded-2xl border border-white/10">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-white text-xs font-black ml-2">{dest.rating}</span>
                  </div>
                </div>
                <h3 className="text-3xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-lg">{dest.name}</h3>
                
                <div className="space-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onMapRequest?.(dest.name); }} 
                    className="w-full flex items-center justify-center bg-white/10 backdrop-blur-xl text-white font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-blue-950 transition-all py-4 rounded-2xl border border-white/20 active:scale-95"
                  >
                    <MapPin className="w-4 h-4 mr-2" /> Explore Venue
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onBookRequest?.(dest.name); }} 
                    className="w-full flex items-center justify-center bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest hover:bg-blue-700 transition-all py-4 rounded-2xl shadow-xl active:scale-95"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" /> Book Experience
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Recommendations - Ultra Modern Layout */}
        <div className="mt-32 p-1 md:p-12 bg-gradient-to-br from-blue-950 to-blue-900 rounded-[4rem] shadow-3xl relative overflow-hidden group/ai">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover/ai:bg-orange-500/20 transition-all duration-1000"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center p-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-orange-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                <Wand2 className="w-4 h-4 mr-2" />
                Next-Gen Discovery
              </div>
              <h3 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tighter">
                Find Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Perfect Spot.</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {preferences.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => fetchAiSuggestions(p.label)}
                    disabled={isAiLoading}
                    className={`flex flex-col items-center justify-center p-6 rounded-[2rem] transition-all active:scale-95 border-2 ${
                      aiPreference === p.label 
                        ? 'bg-white text-blue-950 border-orange-500 shadow-2xl shadow-orange-500/20' 
                        : 'bg-white/5 text-white/50 border-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <span className="text-3xl mb-3">{p.icon}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-center">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 h-full">
              <div className="bg-white/5 backdrop-blur-3xl rounded-[3.5rem] p-10 border border-white/10 min-h-[450px] flex flex-col justify-center relative shadow-2xl">
                {isAiLoading ? (
                  <div className="flex flex-col items-center justify-center space-y-6 py-12">
                    <div className="relative">
                       <Loader2 className="w-16 h-16 text-orange-400 animate-spin" />
                       <Sparkles className="w-6 h-6 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <p className="text-white font-black uppercase text-[10px] tracking-[0.3em] animate-pulse">Personalizing Itinerary...</p>
                  </div>
                ) : aiResult ? (
                  <div className="animate-in fade-in slide-in-from-right-8 duration-1000">
                    <div className="flex items-center space-x-4 mb-10">
                      <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/20">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white font-black uppercase text-[10px] tracking-widest">Ayo AI Recommendation</span>
                        <span className="text-orange-400 text-[9px] font-black uppercase tracking-widest">{aiPreference} Expert Mode</span>
                      </div>
                    </div>
                    <div className="prose prose-invert max-w-none">
                      <p className="text-blue-50 text-xl leading-relaxed font-medium whitespace-pre-line">
                        {aiResult.text}
                      </p>
                    </div>
                    <div className="mt-12 flex flex-col sm:flex-row gap-4">
                       <button 
                         onClick={() => onBookRequest?.(aiPreference)}
                         className="flex-1 bg-white text-blue-950 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all active:scale-95"
                       >
                         Secure Package <ExternalLink className="w-4 h-4 ml-3" />
                       </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
                      <Wand2 className="w-10 h-10 text-white/20" />
                    </div>
                    <h4 className="text-white/30 font-black uppercase text-[11px] tracking-[0.3em]">Select your traveler persona</h4>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal - Ultra Immersive */}
      {selectedDest && (
        <div className="fixed inset-0 z-[120] flex items-end md:items-center justify-center p-0 md:p-6 bg-slate-950/90 backdrop-blur-2xl">
          <div className="bg-white md:rounded-[4rem] w-full max-w-6xl h-full md:h-auto md:max-h-[94vh] overflow-y-auto shadow-3xl animate-in slide-in-from-bottom-20 duration-700 md:zoom-in-95 no-scrollbar flex flex-col">
            
            <div className="relative h-[45vh] md:h-[60vh] flex-shrink-0">
              <ImageCarousel images={selectedDest.imageUrls} />
              
              <div className="absolute top-6 md:top-12 right-6 md:right-12 flex space-x-4 z-30">
                <button 
                  onClick={(e) => handleShare(e, selectedDest)} 
                  className="bg-white/20 hover:bg-white backdrop-blur-2xl p-4 rounded-3xl text-white hover:text-blue-950 transition-all active:scale-75 shadow-2xl border border-white/20"
                >
                  {copiedId === selectedDest.id ? <Check className="w-6 h-6" /> : <Share2 className="w-6 h-6" />}
                </button>
                <button 
                  onClick={() => setSelectedDest(null)} 
                  className="bg-white/20 hover:bg-white backdrop-blur-2xl p-4 rounded-3xl text-white hover:text-blue-950 transition-all active:scale-75 shadow-2xl border border-white/20"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-20 bg-gradient-to-t from-white via-white/80 to-transparent z-10">
                <div className="max-w-4xl mx-auto">
                  <span className="bg-orange-500 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block shadow-xl shadow-orange-500/20">{selectedDest.category}</span>
                  <h2 className="text-4xl md:text-7xl font-black text-blue-950 tracking-tighter leading-none">{selectedDest.name}</h2>
                </div>
              </div>
            </div>
            
            <div className="px-8 md:px-20 pb-20 pt-10">
              <div className="max-w-4xl mx-auto">
                <div className="prose prose-slate max-w-none mb-16">
                  <p className="text-slate-600 text-xl md:text-3xl leading-relaxed font-medium">
                    {selectedDest.description} 
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                  <button 
                    onClick={() => {
                      setSelectedDest(null);
                      onBookRequest?.(selectedDest.name);
                    }}
                    className="flex-1 bg-blue-950 text-white py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center"
                  >
                    <ExternalLink className="w-5 h-5 mr-4" /> Book Experience
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedDest(null);
                      onMapRequest?.(selectedDest.name);
                    }}
                    className="flex-1 bg-slate-50 text-blue-950 border border-slate-200 py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.2em] hover:bg-white active:scale-95 transition-all flex items-center justify-center"
                  >
                    <MapPin className="w-5 h-5 mr-4" /> Wayfinding
                  </button>
                </div>
                
                <ReviewSystem targetId={selectedDest.id} initialReviews={MOCK_REVIEWS[selectedDest.id] || []} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedDestinations;
