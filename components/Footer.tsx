
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Lock } from 'lucide-react';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer id="footer" className="bg-blue-950 text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1" id="about">
            <div className="text-3xl font-extrabold mb-8">
              <span className="text-white">AYO</span>
              <span className="ml-1 text-sm font-black bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent">AYOKELAMPUNG.com</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-10 font-medium">
              Portal informasi terpercaya untuk berita terbaru dan panduan wisata terlengkap di Provinsi Lampung. Mari bersama memajukan Lampung!
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 hover:-translate-y-1 active:scale-90 border border-white/10">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-black mb-8 text-orange-400 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-semibold">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#destinations" className="hover:text-white transition-colors">Destinations</a></li>
              <li><a href="#experiences" className="hover:text-white transition-colors">Events & Festivals</a></li>
              <li><a href="#news" className="hover:text-white transition-colors">Latest News</a></li>
              <li><button onClick={onAdminClick} className="hover:text-white transition-colors flex items-center"><Lock className="w-3 h-3 mr-2" /> Admin Dashboard</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black mb-8 text-orange-400 uppercase tracking-widest text-xs">Categories</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-semibold">
              <li><a href="#destinations" className="hover:text-white transition-colors">Nature & Wildlife</a></li>
              <li><a href="#map-discovery" className="hover:text-white transition-colors">Culinary Experience</a></li>
              <li><a href="#experiences" className="hover:text-white transition-colors">Cultural Heritage</a></li>
              <li><a href="#map-discovery" className="hover:text-white transition-colors">Adventure Sports</a></li>
              <li><a href="#news" className="hover:text-white transition-colors">Modern Lifestyle</a></li>
            </ul>
          </div>

          <div id="contact">
            <h4 className="text-lg font-black mb-8 text-orange-400 uppercase tracking-widest text-xs">Contact Us</h4>
            <ul className="space-y-6 text-slate-400 text-sm font-medium">
              <li className="flex items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <MapPin className="w-4 h-4 text-orange-400" />
                </div>
                <span className="flex-1 mt-2">Jl. Raden Intan No. 12, Bandar Lampung, Indonesia</span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <Phone className="w-4 h-4 text-orange-400" />
                </div>
                <span>+62 (721) 123 4567</span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <Mail className="w-4 h-4 text-orange-400" />
                </div>
                <span>hello@ayokelampung.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[10px] font-black uppercase tracking-widest">
          <p className="mb-4 md:mb-0">© 2024 Ayo Ke Lampung. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
