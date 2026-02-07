
import React, { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryHighlight from './components/CategoryHighlight';
import FeaturedDestinations from './components/FeaturedDestinations';
import MapExplorer from './components/MapExplorer';
import NewsSection from './components/NewsSection';
import EventCalendar from './components/EventCalendar';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import { ArrowUp, Users, Map as MapIcon, Calendar, Zap } from 'lucide-react';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [view, setView] = useState<'landing' | 'admin'>('landing');
  const [externalSearchQuery, setExternalSearchQuery] = useState<string | null>(null);
  
  const [lang, setLang] = useState<'id' | 'en'>(() => {
    const saved = localStorage.getItem('ayokelampung_lang');
    return (saved === 'en' || saved === 'id') ? saved : 'id';
  });

  useEffect(() => {
    localStorage.setItem('ayokelampung_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    const handleScroll = () => setShowScrollTop(window.scrollY > 800);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [view]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Central handler to trigger map discovery from any part of the app
  const triggerMapSearch = useCallback((query: string) => {
    setExternalSearchQuery(query);
    const mapSection = document.getElementById('map-discovery');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  if (view === 'admin') {
    return <AdminDashboard onExit={() => setView('landing')} />;
  }

  return (
    <div className="min-h-screen selection:bg-orange-100 selection:text-orange-900 pb-20 md:pb-0 relative flex flex-col">
      <Navbar onAdminClick={() => setView('admin')} lang={lang} setLang={setLang} />
      
      {/* Floating Scroll to Top */}
      <button 
        onClick={scrollToTop}
        className={`fixed right-6 md:right-10 bottom-28 md:bottom-10 z-[85] glass p-4 rounded-full shadow-2xl transition-all duration-500 transform ${
          showScrollTop ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-50 pointer-events-none'
        } hover:scale-110 active:scale-95 text-blue-950 border border-white/40`}
      >
        <ArrowUp className="w-6 h-6" />
      </button>

      <main className="relative z-10 flex-1">
        <Hero lang={lang} />
        
        {/* Quick Stats Strip - Interactive Navigation */}
        <section className="relative z-20 -mt-10 md:-mt-20 px-6 reveal">
          <div className="max-w-6xl mx-auto glass rounded-[3rem] p-8 md:p-12 shadow-2xl border border-white/50 flex flex-wrap justify-around gap-8">
            <div className="text-center group cursor-default">
              <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-2xl mb-4 mx-auto group-hover:scale-110 transition-transform">
                <Users className="text-orange-600 w-6 h-6" />
              </div>
              <div className="text-3xl font-black text-blue-950">2.5M+</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">
                {lang === 'id' ? 'Pengunjung Tahunan' : 'Visitors Yearly'}
              </div>
            </div>
            <a href="#destinations" className="text-center group cursor-pointer transition-all hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-2xl mb-4 mx-auto group-hover:scale-110 transition-transform group-hover:bg-blue-200">
                <MapIcon className="text-blue-600 w-6 h-6" />
              </div>
              <div className="text-3xl font-black text-blue-950 group-hover:text-blue-700">150+</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">
                {lang === 'id' ? 'Destinasi' : 'Destinations'}
              </div>
            </a>
            <a href="#experiences" className="text-center group cursor-pointer transition-all hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-2xl mb-4 mx-auto group-hover:scale-110 transition-transform group-hover:bg-emerald-200">
                <Calendar className="text-emerald-600 w-6 h-6" />
              </div>
              <div className="text-3xl font-black text-blue-950 group-hover:text-emerald-700">45+</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">
                {lang === 'id' ? 'Acara Tahunan' : 'Annual Events'}
              </div>
            </a>
            <button 
              onClick={() => {
                const searchInput = document.getElementById('ai-search-input');
                searchInput?.focus();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-center group cursor-pointer transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-2xl mb-4 mx-auto group-hover:scale-110 transition-transform group-hover:bg-purple-200">
                <Zap className="text-purple-600 w-6 h-6" />
              </div>
              <div className="text-3xl font-black text-blue-950 group-hover:text-purple-700">AI</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">
                {lang === 'id' ? 'Panduan Wisata' : 'Guided Trips'}
              </div>
            </button>
          </div>
        </section>

        <CategoryHighlight />
        <FeaturedDestinations onMapRequest={triggerMapSearch} />
        <MapExplorer externalQuery={externalSearchQuery} onQueryHandled={() => setExternalSearchQuery(null)} />
        <EventCalendar onMapRequest={triggerMapSearch} />

        {/* Dynamic CTA Section */}
        <section id="cta" className="py-24 px-6 md:px-4 reveal">
          <div className="max-w-6xl mx-auto bg-gradient-to-br from-blue-900 to-blue-950 rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-3xl shadow-blue-900/20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl animate-float"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl animate-float-slow"></div>
            
            <div className="max-w-2xl mx-auto text-center relative z-10 text-white">
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
                {lang === 'id' ? 'Mulai' : 'Start Your'} <br />
                <span className="text-orange-400">{lang === 'id' ? 'Petualangan Anda' : 'Adventure Today'}</span>
              </h2>
              <p className="text-xl opacity-80 mb-12 leading-relaxed font-medium">
                {lang === 'id' 
                  ? 'Buka panduan lokal eksklusif dan rencana perjalanan yang dipersonalisasi khusus untuk Anda.' 
                  : 'Unlock exclusive local guides and personalized itineraries generated just for you.'}
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <a 
                  href="#news"
                  className="w-full sm:w-auto bg-orange-500 text-white px-12 py-5 rounded-[2rem] font-black text-lg hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30 hover:-translate-y-1 active:translate-y-0 text-center uppercase tracking-tighter"
                >
                  {lang === 'id' ? 'Gabung ke Portal' : 'Join The Portal'}
                </a>
                <a 
                  href="#footer"
                  className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-5 rounded-[2rem] font-black text-lg hover:bg-white/20 transition-all hover:-translate-y-1 active:translate-y-0 text-center uppercase tracking-tighter"
                >
                  {lang === 'id' ? 'Kontak Panduan' : 'Contact Guide'}
                </a>
              </div>
            </div>
          </div>
        </section>

        <NewsSection />

        <section className="py-20 bg-slate-50 border-y border-slate-100 reveal">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-12">
              {lang === 'id' ? 'Didukung Oleh' : 'Proudly Supported By'}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              <div className="h-10 w-32 bg-slate-300 rounded-[1rem] animate-pulse"></div>
              <div className="h-10 w-32 bg-slate-300 rounded-[1rem] animate-pulse delay-75"></div>
              <div className="h-10 w-32 bg-slate-300 rounded-[1rem] animate-pulse delay-150"></div>
              <div className="h-10 w-32 bg-slate-300 rounded-[1rem] animate-pulse delay-200"></div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer onAdminClick={() => setView('admin')} />
    </div>
  );
}

export default App;
