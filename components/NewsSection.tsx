
import React, { useState } from 'react';
import { Calendar, ArrowRight, X, MessageSquare, Share2, Check } from 'lucide-react';
import { NewsItem } from '../types';
import ReviewSystem from './ReviewSystem';

const NEWS_MOCK: NewsItem[] = [
  {
    id: 'n1',
    title: 'Festival Krakatau 2024: Parade Budaya Terbesar se-Lampung',
    excerpt: 'Ribuan peserta dari seluruh kabupaten memadati jalanan Bandar Lampung untuk memamerkan kekayaan budaya tapis...',
    category: 'Events',
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800',
    date: '24 May 2024'
  },
  {
    id: 'n2',
    title: 'Modernisasi Bandara Radin Inten II Siap Sambut Wisatawan Internasional',
    excerpt: 'Pemerintah Provinsi Lampung menargetkan peningkatan konektivitas udara untuk mendukung pariwisata bahari...',
    category: 'Infrastructure',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Radin_Inten_2_Airport.jpg/250px-Radin_Inten_2_Airport.jpg',
    date: '22 May 2024'
  },
  {
    id: 'n3',
    title: 'Kopi Robusta Lampung Mendunia di Pameran Specialty Coffee Association',
    excerpt: 'Citra rasa unik kopi Lampung berhasil mencuri perhatian buyer internasional dari Eropa dan Amerika...',
    category: 'Economy',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    date: '20 May 2024'
  }
];

const NewsSection: React.FC = () => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleShare = async (e: React.MouseEvent, item: NewsItem) => {
    e.stopPropagation();
    
    // Validate URL to prevent "Invalid URL" error in sandboxed environments
    let shareUrl = '';
    try {
      const currentUrl = window.location.href;
      const parsed = new URL(currentUrl);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        shareUrl = currentUrl;
      }
    } catch (err) {
      console.warn('Sharing URL validation failed', err);
    }

    const shareData: ShareData = {
      title: item.title,
      text: item.excerpt,
      ...(shareUrl && { url: shareUrl })
    };

    if (navigator.share && shareUrl) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
          // Fallback if share fails with invalid URL error
          copyToClipboard(item.id);
        }
      }
    } else {
      copyToClipboard(item.id);
    }
  };

  const copyToClipboard = (id: string) => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleViewAll = () => {
    const newsEl = document.getElementById('news');
    if (newsEl) {
      window.scrollTo({
        top: newsEl.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="news" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="reveal">
            <h2 className="text-4xl font-extrabold text-blue-900 mb-4 tracking-tighter">Latest From Lampung</h2>
            <p className="text-gray-600 max-w-lg font-medium">Stay updated with the most recent developments, cultural festivals, and business updates from across the province.</p>
          </div>
          <button 
            onClick={handleViewAll}
            className="hidden md:flex items-center space-x-2 text-orange-600 font-bold hover:text-orange-700 transition-colors reveal active:scale-95"
          >
            <span>View All News</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS_MOCK.map((item) => (
            <article key={item.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all group reveal">
              <div className="relative overflow-hidden h-64">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                  {item.category}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center text-slate-400 text-xs font-bold mb-4 uppercase tracking-widest">
                  <Calendar className="w-4 h-4 mr-2" />
                  {item.date}
                </div>
                <h3 className="text-xl font-black text-blue-950 mb-4 leading-tight group-hover:text-blue-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-2 font-medium">
                  {item.excerpt}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <button 
                    onClick={() => setSelectedNews(item)}
                    className="text-blue-900 font-black text-xs uppercase tracking-widest flex items-center hover:text-orange-600 transition-colors active:scale-95"
                  >
                    Read & Review <MessageSquare className="w-4 h-4 ml-2" />
                  </button>
                  <button 
                    onClick={(e) => handleShare(e, item)}
                    className="flex items-center space-x-2 text-slate-400 hover:text-orange-500 transition-colors font-black text-xs uppercase tracking-widest active:scale-90"
                  >
                    {copiedId === item.id ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                    <span>{copiedId === item.id ? 'Copied' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* News Modal with Review System */}
      {selectedNews && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="bg-white rounded-[3rem] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 no-scrollbar">
            <div className="relative h-64 md:h-80">
              <img src={selectedNews.imageUrl} alt={selectedNews.title} className="w-full h-full object-cover" />
              <div className="absolute top-6 right-6 flex space-x-3">
                <button 
                  onClick={(e) => handleShare(e, selectedNews)}
                  className="bg-black/40 hover:bg-black/60 backdrop-blur-md p-3 rounded-2xl text-white transition-all active:scale-90"
                  title="Share this news"
                >
                  {copiedId === selectedNews.id ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                </button>
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="bg-black/40 hover:bg-black/60 backdrop-blur-md p-3 rounded-2xl text-white transition-all active:scale-90"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="p-10 md:p-14">
              <div className="flex items-center space-x-3 mb-6">
                <span className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {selectedNews.category}
                </span>
                <span className="text-slate-400 font-bold text-xs">•</span>
                <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">{selectedNews.date}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-blue-950 mb-8 leading-tight tracking-tight">{selectedNews.title}</h2>
              <div className="prose prose-slate max-w-none mb-12">
                <p className="text-slate-600 text-lg leading-relaxed font-medium mb-6">{selectedNews.excerpt}</p>
                <p className="text-slate-500 leading-relaxed font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
              </div>

              <ReviewSystem 
                targetId={selectedNews.id} 
                initialReviews={[]} 
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default NewsSection;
