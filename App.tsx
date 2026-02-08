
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
import LoginPage from './components/LoginPage';
import { ArrowUp, Users, Map as MapIcon, Calendar, Zap, Globe, ShieldCheck, Plane } from 'lucide-react';

const TRAVELOKA_PARTNER_URL = "https://www.traveloka.com/en-id?id=752815387619527562";
const GARUDA_PARTNER_URL = "https://www.garuda-indonesia.com/flights/id-id/";
const TRAVELOKA_LOGO = "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/f/fbab4f587da2242fbe9858fe3e5ba717.svg";
const GARUDA_LOGO = "https://assets.airtrfx.com/media-em/ga/logos/ga-large-default.svg";

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [view, setView] = useState<'landing' | 'login' | 'admin'>('landing');
  const [externalSearchQuery, setExternalSearchQuery] = useState<string | null>(null);
  const [eventLocationFilter, setEventLocationFilter] = useState<string | null>(null);
  
  const [lang, setLang] = useState<'id' | 'en'>(() => {
    const saved = localStorage.getItem('ayokelampung_lang');
    return (saved === 'en' || saved === 'id') ? saved : 'id';
  });

  useEffect(() => {
    localStorage.setItem('ayokelampung_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (view !== 'landing') return;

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

  const triggerMapSearch = useCallback((query: string) => {
    setExternalSearchQuery(query);
    const mapSection = document.getElementById('map-discovery');
    if (mapSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = mapSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []);

  const triggerBookEvent = useCallback((location: string) => {
    const searchQuery = encodeURIComponent(`${location} Lampung`);
    window.open(`${TRAVELOKA_PARTNER_URL}`, '_blank');
  }, []);

  const triggerFlightBooking = useCallback(() => {
    window.open(GARUDA_PARTNER_URL, '_blank');
  }, []);

  const handleAdminAuthSuccess = (role: string) => {
    setView('admin');
  };

  if (view === 'login') {
    return <LoginPage onLoginSuccess={handleAdminAuthSuccess} onBack={() => setView('landing')} />;
  }

  if (view === 'admin') {
    return <AdminDashboard onExit={() => setView('landing')} />;
  }

  const regencies = [
    'Bandar Lampung', 'Metro', 'Lampung Selatan', 'Lampung Tengah', 'Lampung Utara', 
    'Lampung Barat', 'Tulang Bawang', 'Tulang Bawang Barat', 'Mesuji', 'Pesisir Barat', 
    'Tanggamus', 'Pringsewu', 'Pesawaran', 'Way Kanan', 'Lampung Timur'
  ];

  return (
    <div className="min-h-screen selection:bg-orange-100 selection:text-orange-900 pb-20 md:pb-0 relative flex flex-col">
      <Navbar onAdminClick={() => setView('login')} lang={lang} setLang={setLang} />
      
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
        
        {/* Joint Partnership Banner */}
        <section className="bg-blue-950 py-12 relative overflow-hidden reveal">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="lg:max-w-md text-center lg:text-left">
                <div className="inline-flex items-center space-x-2 text-orange-400 font-black text-[10px] uppercase tracking-[0.3em] mb-4">
                  <Globe className="w-4 h-4" />
                  <span>Provincial Integration</span>
                </div>
                <h2 className="text-3xl font-black text-white mb-4 leading-tight tracking-tight">
                  One Unified Gateway <br />
                  <span className="text-blue-400">15 Tourism Offices</span>
                </h2>
                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                  Official digital partner representing the tourism authority of all 15 regencies in Lampung province.
                </p>
              </div>
              
              <div className="flex-1 grid grid-cols-3 sm:grid-cols-5 gap-3">
                {regencies.map(reg => (
                  <div key={reg} className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-all cursor-default">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mb-2 opacity-50 group-hover:opacity-100" />
                    <span className="text-[8px] font-black text-white/60 uppercase tracking-tighter leading-none group-hover:text-white">{reg}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        </section>

        {/* Quick Stats Strip */}
        <section className="relative z-20 -mt-10 px-6 reveal">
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
        <FeaturedDestinations onMapRequest={triggerMapSearch} onBookRequest={triggerBookEvent} />
        <MapExplorer externalQuery={externalSearchQuery} onQueryHandled={() => setExternalSearchQuery(null)} />
        <EventCalendar onMapRequest={triggerMapSearch} prefillLocation={eventLocationFilter} />

        {/* Partners CTA */}
        <section id="cta" className="py-24 px-6 md:px-4 reveal">
          <div className="max-w-6xl mx-auto bg-gradient-to-br from-blue-900 to-blue-950 rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-3xl shadow-blue-900/20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl animate-float"></div>
            
            <div className="max-w-3xl mx-auto text-center relative z-10 text-white">
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
                {lang === 'id' ? 'Terbang & Jelajah' : 'Fly & Explore'} <br />
                <span className="text-orange-400">{lang === 'id' ? 'Lampung Sekarang' : 'Lampung Today'}</span>
              </h2>
              <p className="text-xl opacity-80 mb-12 leading-relaxed font-medium">
                {lang === 'id' 
                  ? 'Nikmati perjalanan premium dengan Garuda Indonesia dan booking akomodasi termudah via Traveloka.' 
                  : 'Experience premium flights with Garuda Indonesia and seamless booking via Traveloka.'}
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <button 
                  onClick={triggerFlightBooking}
                  className="w-full sm:w-auto bg-white text-blue-900 px-10 py-5 rounded-[2rem] font-black text-sm hover:bg-slate-100 transition-all shadow-2xl active:scale-95 text-center uppercase tracking-widest flex items-center justify-center"
                >
                  <Plane className="w-5 h-5 mr-3" /> {lang === 'id' ? 'Tiket Garuda' : 'Garuda Flights'}
                </button>
                <button 
                  onClick={() => triggerBookEvent('Lampung')}
                  className="w-full sm:w-auto bg-orange-500 text-white px-10 py-5 rounded-[2rem] font-black text-sm hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30 active:scale-95 text-center uppercase tracking-widest"
                >
                  {lang === 'id' ? 'Cek di Traveloka' : 'Check Traveloka'}
                </button>
              </div>
            </div>
          </div>
        </section>

        <NewsSection />

        {/* Partner Logos Strip */}
        <section className="py-20 bg-slate-50 border-y border-slate-200 reveal">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-12">
              {lang === 'id' ? 'Partner Strategis Resmi' : 'Official Strategic Partners'}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-32">
              <a href={GARUDA_PARTNER_URL} target="_blank" className="h-16 w-52 opacity-80 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                <img src={GARUDA_LOGO} alt="Garuda Indonesia Official Partner" className="h-full w-auto object-contain" />
              </a>
              <a href={TRAVELOKA_PARTNER_URL} target="_blank" className="h-14 w-44 opacity-80 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                <img src={TRAVELOKA_LOGO} alt="Traveloka Official Partner" className="h-full w-auto object-contain" />
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer onAdminClick={() => setView('login')} />
    </div>
  );
}

export default App;
