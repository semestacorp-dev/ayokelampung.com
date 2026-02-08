
import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Search, Map, Calendar, Newspaper, Home, Compass, Sparkles, LayoutDashboard, Languages, ShieldCheck, Plane } from 'lucide-react';

interface NavbarProps {
  onAdminClick?: () => void;
  lang: 'id' | 'en';
  setLang: (lang: 'id' | 'en') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAdminClick, lang, setLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'destinations', 'map-discovery', 'experiences', 'news'];
      let current = 'home';
      const scrollPosition = window.scrollY + 150;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchTrigger = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('home');
    
    setTimeout(() => {
      const searchInput = document.getElementById('ai-search-input') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 600);
  };

  const navLinks = [
    { name: 'EXPLORE', id: 'destinations', icon: Compass },
    { name: 'MAP', id: 'map-discovery', icon: Map },
    { name: 'EVENTS', id: 'experiences', icon: Calendar },
    { name: 'NEWS', id: 'news', icon: Newspaper },
  ];

  return (
    <>
      <nav className={`fixed w-full z-[80] transition-all duration-500 ${
        scrolled ? 'py-3 glass shadow-xl border-b border-slate-200/50' : 'py-6 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <button 
              onClick={() => scrollToSection('home')} 
              className="flex-shrink-0 flex items-center group transition-transform active:scale-95 text-left"
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img 
                    src="https://lh3.googleusercontent.com/d/14IF5dZOzmClLqsxPQlmUT0rh-AR5v9jY" 
                    alt="Ayo Ke Lampung Logo" 
                    className="h-10 md:h-12 w-auto object-contain drop-shadow-md relative z-10"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:space-x-1">
                    <span className={`text-2xl font-black tracking-tighter transition-colors duration-300 ${scrolled ? 'text-blue-950' : 'text-white'}`}>
                      AYO
                    </span>
                    <span className="text-[10px] font-black text-orange-500 uppercase tracking-tighter leading-none block">
                      KELAMPUNG.com
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 mt-0.5 opacity-80">
                    <ShieldCheck className={`w-3 h-3 ${scrolled ? 'text-blue-600' : 'text-blue-400'}`} />
                    <span className={`text-[7px] font-black uppercase tracking-widest ${scrolled ? 'text-slate-400' : 'text-white/60'}`}>
                      GARUDA & TRAVELOKA PARTNER
                    </span>
                  </div>
                </div>
              </div>
            </button>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`font-black transition-all hover:text-orange-500 text-[11px] uppercase tracking-[0.2em] relative group py-2 ${
                    activeSection === link.id 
                      ? 'text-orange-500' 
                      : scrolled ? 'text-slate-600' : 'text-white/90'
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-orange-500 transition-all duration-300 ${activeSection === link.id ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-50'}`}></span>
                </button>
              ))}
              
              <div className="flex items-center space-x-3 ml-4">
                <button 
                  onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                    scrolled 
                      ? 'bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-600' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Languages className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{lang.toUpperCase()}</span>
                </button>

                <button 
                  onClick={onAdminClick}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                    scrolled 
                      ? 'bg-slate-100 text-slate-600 hover:bg-orange-100 hover:text-orange-600' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">DASH</span>
                </button>
                
                <button 
                  onClick={handleSearchTrigger}
                  className="bg-orange-500 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-600 transition-all transform hover:scale-105 shadow-xl shadow-orange-500/25 active:scale-95 flex items-center"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  {lang === 'id' ? 'TANYA AI' : 'ASK AI'}
                </button>
              </div>
            </div>

            <div className="md:hidden flex items-center space-x-2">
               <button 
                onClick={handleSearchTrigger}
                className={`p-3 rounded-full transition-all active:scale-90 shadow-sm ${scrolled ? 'text-blue-950 bg-slate-100/50' : 'text-white bg-white/10'}`}
               >
                <Search className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[90] bg-white/95 backdrop-blur-xl border-t border-slate-200 px-6 py-4 flex justify-around items-center shadow-[0_-10px_30px_rgba(0,0,0,0.08)] pb-10">
        {navLinks.map((link) => (
          <button 
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className={`flex flex-col items-center space-y-1.5 transition-all active:scale-75 ${activeSection === link.id ? 'text-orange-500' : 'text-slate-400'}`}
          >
            <link.icon className={`w-6 h-6 ${activeSection === link.id ? 'animate-bounce-short' : ''}`} />
            <span className="text-[9px] font-black uppercase tracking-tighter">{link.name}</span>
          </button>
        ))}
        <button 
            onClick={onAdminClick}
            className="flex flex-col items-center space-y-1.5 text-slate-400 active:scale-75"
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[9px] font-black uppercase tracking-tighter">DASH</span>
          </button>
      </nav>
    </>
  );
};

export default Navbar;
