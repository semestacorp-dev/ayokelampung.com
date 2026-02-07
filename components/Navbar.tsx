
import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Map, Calendar, Newspaper, Home, Compass, Sparkles, LayoutDashboard, Languages } from 'lucide-react';

interface NavbarProps {
  onAdminClick?: () => void;
  lang: 'id' | 'en';
  setLang: (lang: 'id' | 'en') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAdminClick, lang, setLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'destinations', 'map-discovery', 'experiences', 'news'];
      let current = 'home';
      
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = id;
          }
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
    const searchInput = document.getElementById('ai-search-input') as HTMLInputElement;
    if (searchInput) {
      const elementPosition = searchInput.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 150;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      setTimeout(() => {
        searchInput.focus();
        const container = searchInput.closest('.group');
        if (container) {
          container.classList.add('ring-4', 'ring-orange-500/50');
          setTimeout(() => container.classList.remove('ring-4', 'ring-orange-500/50'), 1500);
        }
      }, 600);
    }
  };

  const navLinks = [
    { name: lang === 'id' ? 'Eksplor' : 'Explore', id: 'destinations', href: '#destinations', icon: Compass },
    { name: lang === 'id' ? 'Peta' : 'Map', id: 'map-discovery', href: '#map-discovery', icon: Map },
    { name: lang === 'id' ? 'Acara' : 'Events', id: 'experiences', href: '#experiences', icon: Calendar },
    { name: lang === 'id' ? 'Berita' : 'News', id: 'news', href: '#news', icon: Newspaper },
  ];

  return (
    <>
      {/* Top Desktop Navbar */}
      <nav className={`fixed w-full z-[80] transition-all duration-500 ${
        scrolled ? 'py-3 glass shadow-lg border-b border-white/20' : 'py-6 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#home" className="flex-shrink-0 flex items-center group transition-transform active:scale-95">
              <span className={`text-2xl md:text-3xl font-extrabold transition-colors duration-300 ${scrolled ? 'text-blue-950' : 'text-white'}`}>
                AYO<span className="ml-1 text-sm font-black bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">KELAMPUNG.com</span>
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`font-bold transition-all hover:text-orange-500 text-sm uppercase tracking-widest relative group ${
                    activeSection === link.id 
                      ? 'text-orange-500' 
                      : scrolled ? 'text-slate-600' : 'text-white/90'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full ${activeSection === link.id ? 'w-full' : ''}`}></span>
                </a>
              ))}
              <div className="w-px h-6 bg-slate-200/20 mx-2"></div>
              
              {/* Language Switcher */}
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
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  scrolled 
                    ? 'bg-slate-100 text-slate-600 hover:bg-orange-100 hover:text-orange-600' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-widest">Dash</span>
              </button>
              
              <button 
                onClick={handleSearchTrigger}
                className="bg-orange-500 text-white px-7 py-3 rounded-2xl font-black text-sm uppercase tracking-tighter hover:bg-orange-600 transition-all transform hover:scale-105 shadow-xl shadow-orange-500/25 active:scale-95 flex items-center"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {lang === 'id' ? 'Tanya AI' : 'Ask AI'}
              </button>
            </div>

            {/* Mobile Header Icons */}
            <div className="md:hidden flex items-center space-x-2">
               <button 
                onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
                className={`p-3 rounded-full transition-all active:scale-90 shadow-sm font-black text-[10px] flex items-center space-x-1 ${scrolled ? 'text-blue-950 bg-slate-100/50' : 'text-white bg-white/10'}`}
               >
                <Languages className="w-4 h-4" />
                <span>{lang.toUpperCase()}</span>
              </button>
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

      {/* Mobile Floating AI Button */}
      <div className="md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500">
        <button 
          onClick={handleSearchTrigger}
          className="bg-gradient-to-br from-orange-400 to-orange-600 text-white p-6 rounded-full shadow-2xl shadow-orange-500/50 active:scale-90 border-4 border-white transition-all hover:shadow-orange-500/70 ring-8 ring-orange-500/10 flex items-center justify-center group"
          aria-label="Ask AI Assistant"
        >
          <Sparkles className="w-8 h-8 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-12 left-1/2 -translate-x-1/2 glass px-4 py-1.5 rounded-full text-[10px] font-black text-blue-950 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity uppercase">
            {lang === 'id' ? 'Tanya AI' : 'Ask AI Assistant'}
          </span>
        </button>
      </div>
    </>
  );
};

export default Navbar;
