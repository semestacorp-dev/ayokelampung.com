
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Star, MapPin, X, Sparkles, ChevronLeft, ChevronRight, Share2, Check, ZoomIn, ZoomOut, Calendar, Ticket, Wand2, Loader2, Info, ArrowRight } from 'lucide-react';
import { Destination, Review } from '../types';
import ReviewSystem from './ReviewSystem';
import { getTourismRecommendations } from '../services/geminiService';

interface FeaturedDestinationsProps {
  onMapRequest?: (query: string) => void;
}

const DESTINATIONS: Destination[] = [
  {
    id: 'd1',
    name: 'Way Kambas National Park',
    description: 'The iconic elephant conservation center set in a sprawling lowland rainforest. Home to the endangered Sumatran rhinoceros and elephants.',
    category: 'Wildlife',
    imageUrl: 'https://images.unsplash.com/photo-1596402184320-417d7178b2cd?auto=format&fit=crop&q=80&w=800',
    imageUrls: [
      'https://images.unsplash.com/photo-1596402184320-417d7178b2cd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581007871115-f14bc016e0a4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.8
  },
  {
    id: 'd2',
    name: 'Pahawang Island',
    description: 'Paradise for snorkelers with crystal clear waters and colorful clownfish colonies. Known for its underwater temple and scenic sunsets.',
    category: 'Beach',
    imageUrl: 'https://images.unsplash.com/photo-1544945582-3b466dca8204?auto=format&fit=crop&q=80&w=800',
    imageUrls: [
      'https://images.unsplash.com/photo-1544945582-3b466dca8204?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800'
    ],
    rating: 4.9
  },
  {
    id: 'd3',
    name: 'Kiluan Bay',
    description: 'Witness hundreds of dolphins dancing in the wild sea of Lampung Bay. A hidden gem for nature photographers.',
    category: 'Wildlife',
    imageUrl: 'https://images.unsplash.com/photo-1570759310447-8575b89ed2b7?auto=format&fit=crop&q=80&w=800',
    imageUrls: [
      'https://images.unsplash.com/photo-1570759310447-8575b89ed2b7?auto=format&fit=crop&q=80&w=800',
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
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const next = useCallback(() => {
    if (isZoomed) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length, isZoomed]);

  const prev = useCallback(() => {
    if (isZoomed) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length, isZoomed]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden group/carousel select-none cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => window.innerWidth > 768 && setIsZoomed(true)}
      onMouseLeave={() => window.innerWidth > 768 && setIsZoomed(false)}
    >
      <div 
        className="flex transition-transform duration-500 ease-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="w-full h-full flex-shrink-0 relative overflow-hidden">
            <img 
              src={src} 
              className="w-full h-full object-cover transition-transform duration-300 ease-out" 
              style={{ 
                transform: isZoomed && currentIndex === i ? 'scale(2)' : 'scale(1)',
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
              }}
              alt={`View ${i + 1}`} 
              draggable={false}
            />
          </div>
        ))}
      </div>

      {images.length > 1 && !isZoomed && (
        <>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full glass text-blue-950 opacity-0 group-hover/carousel:opacity-100 transition-opacity z-10">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full glass text-blue-950 opacity-0 group-hover/carousel:opacity-100 transition-opacity z-10">
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}
    </div>
  );
};

const FeaturedDestinations: React.FC<FeaturedDestinationsProps> = ({ onMapRequest }) => {
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // AI Suggestions State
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
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Handpicked for You
          </div>
          <h2 className="text-4xl font-extrabold text-blue-900 mb-4 tracking-tighter">Featured Destinations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">From high-altitude coffee plantations to deep-sea adventures, find your perfect escape in Lampung.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {DESTINATIONS.map((dest) => (
            <div 
              key={dest.id} 
              onClick={() => setSelectedDest(dest)}
              className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] h-[520px] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <img src={dest.imageUrl} alt={dest.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-orange-500 px-3 py-1 rounded-full text-white text-[10px] font-black uppercase tracking-widest">{dest.category}</span>
                  <div className="flex items-center text-yellow-400 bg-black/40 backdrop-blur px-2.5 py-1 rounded-xl">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-white text-xs font-black ml-1.5">{dest.rating}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-black text-white mb-6 leading-tight tracking-tight">{dest.name}</h3>
                <button onClick={(e) => { e.stopPropagation(); onMapRequest?.(dest.name); }} className="flex items-center text-white/70 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors py-2"><MapPin className="w-3 h-3 mr-2" /> Explore Venue</button>
              </div>
            </div>
          ))}
        </div>

        {/* AI Personalized Recommendations Section */}
        <div className="mt-24 p-8 md:p-12 bg-gradient-to-br from-blue-900 to-blue-950 rounded-[3.5rem] shadow-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-400 text-[10px] font-black uppercase tracking-widest mb-6 border border-orange-500/30">
                <Wand2 className="w-3.5 h-3.5 mr-2" />
                Smart Discovery
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight tracking-tight">
                Not sure where to go next? <br />
                <span className="text-orange-400">Ask our Native AI.</span>
              </h3>
              <p className="text-blue-100/70 text-lg mb-10 leading-relaxed">
                Tell us your travel style, and we'll suggest hidden gems in Lampung you won't find in typical brochures.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {preferences.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => fetchAiSuggestions(p.label)}
                    disabled={isAiLoading}
                    className={`flex items-center space-x-2 px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-tighter transition-all active:scale-95 ${
                      aiPreference === p.label 
                        ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/40' 
                        : 'bg-white/10 text-white/80 border border-white/10 hover:bg-white/20'
                    }`}
                  >
                    <span>{p.icon}</span>
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white/5 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/10 min-h-[300px] flex flex-col justify-center">
                {isAiLoading ? (
                  <div className="flex flex-col items-center justify-center space-y-4 py-12">
                    <Loader2 className="w-12 h-12 text-orange-400 animate-spin" />
                    <p className="text-orange-100 font-bold uppercase text-[10px] tracking-[0.2em] animate-pulse">Personalizing Experience...</p>
                  </div>
                ) : aiResult ? (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-700">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <span className="text-white font-black uppercase text-[10px] tracking-widest">AI Generated Itinerary</span>
                    </div>
                    <div className="prose prose-invert max-w-none">
                      <p className="text-blue-50 text-base md:text-lg leading-relaxed font-medium whitespace-pre-line">
                        {aiResult.text}
                      </p>
                    </div>
                    {aiResult.sources && aiResult.sources.length > 0 && (
                      <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                         <div className="flex items-center space-x-4">
                           <Info className="w-4 h-4 text-white/30" />
                           <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Verified by Real Data</span>
                         </div>
                         <button 
                           onClick={() => onMapRequest?.(aiPreference)}
                           className="text-orange-400 text-[10px] font-black uppercase tracking-widest flex items-center hover:text-white transition-colors"
                         >
                           View on Peta <ArrowRight className="w-3.5 h-3.5 ml-2" />
                         </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-white/20">
                      <Wand2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-white/40 font-black uppercase text-[10px] tracking-[0.2em]">Select an interest above to begin</h4>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Detail Placeholder */}
      {selectedDest && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="bg-white rounded-[3.5rem] w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-500 no-scrollbar">
            <div className="relative h-[50vh] min-h-[350px]">
              <ImageCarousel images={selectedDest.imageUrls} />
              <div className="absolute top-8 right-8 flex space-x-3 z-20">
                <button onClick={(e) => handleShare(e, selectedDest)} className="bg-white/20 hover:bg-white/40 backdrop-blur-xl p-3 rounded-2xl text-white transition-all active:scale-90">
                  {copiedId === selectedDest.id ? <Check className="w-6 h-6" /> : <Share2 className="w-6 h-6" />}
                </button>
                <button onClick={() => setSelectedDest(null)} className="bg-white/20 hover:bg-white/40 backdrop-blur-xl p-3 rounded-2xl text-white transition-all active:scale-90"><X className="w-6 h-6" /></button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none z-10">
                <span className="bg-orange-500 text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-4 inline-block">{selectedDest.category}</span>
                <h2 className="text-4xl md:text-5xl font-black text-blue-950 tracking-tighter">{selectedDest.name}</h2>
              </div>
            </div>
            
            <div className="p-10 md:p-14">
              <div className="prose prose-slate max-w-none mb-14">
                <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-medium">
                  {selectedDest.description} 
                  <br /><br />
                  Discover the authentic beauty of Lampung. From coastal wonders to highland coffee trails, this spot embodies the spirit of Sumatra's rising star.
                </p>
              </div>
              <ReviewSystem targetId={selectedDest.id} initialReviews={MOCK_REVIEWS[selectedDest.id] || []} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedDestinations;
