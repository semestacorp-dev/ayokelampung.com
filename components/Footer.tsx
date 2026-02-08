
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Lock, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer id="footer" className="bg-blue-950 text-white pt-24 pb-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1" id="about">
            <div className="flex items-center space-x-4 mb-8">
              <img 
                src="https://lh3.googleusercontent.com/d/14IF5dZOzmClLqsxPQlmUT0rh-AR5v9jY" 
                alt="Ayo Logo" 
                className="h-12 w-auto object-contain"
              />
              <div className="text-3xl font-extrabold">
                <span className="text-white">AYO</span>
                <span className="ml-1 text-sm font-black bg-gradient-to-r from-white to-orange-400 bg-clip-text text-transparent uppercase tracking-widest">PORTAL</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium">
              Official Tourism Portal of Lampung. Proudly partnered with Garuda Indonesia and Traveloka for world-class tourism accessibility.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-center space-x-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                <img src="https://assets.airtrfx.com/media-em/ga/logos/ga-large-default.svg" alt="Garuda Indonesia" className="h-6 w-auto grayscale brightness-200" />
                <div className="h-4 w-px bg-white/10 mx-1"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Official Airline</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/5 border border-white/10 rounded-2xl p-4">
                <img src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/f/fbab4f587da2242fbe9858fe3e5ba717.svg" alt="Traveloka" className="h-4 w-auto grayscale brightness-200" />
                <div className="h-4 w-px bg-white/10 mx-1"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Official Travel Partner</span>
              </div>
            </div>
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
            <h4 className="text-lg font-black mb-8 text-orange-400 uppercase tracking-widest text-xs">Official Services</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-semibold">
              <li><a href="https://www.garuda-indonesia.com/flights/id-id/" target="_blank" className="hover:text-white transition-colors">Book Garuda Flight</a></li>
              <li><a href="https://www.traveloka.com/en-id/hotel" target="_blank" className="hover:text-white transition-colors">Hotels in Lampung</a></li>
              <li><a href="https://www.traveloka.com/en-id/activities" target="_blank" className="hover:text-white transition-colors">Traveloka Xperience</a></li>
              <li><a href="https://www.traveloka.com/en-id/car-rental" target="_blank" className="hover:text-white transition-colors">Car Rental Lampung</a></li>
              <li><a href="https://www.traveloka.com/en-id/train" target="_blank" className="hover:text-white transition-colors">Train Tickets</a></li>
            </ul>
          </div>

          <div id="contact">
            <h4 className="text-lg font-black mb-8 text-orange-400 uppercase tracking-widest text-xs">Contact Us</h4>
            <ul className="space-y-6 text-slate-400 text-sm font-medium">
              <li className="flex items-start">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-4 border border-white/10">
                  <MapPin className="w-4 h-4 text-orange-400" />
                </div>
                <span className="flex-1 mt-2">Jl. Raden Intan No. 12, Bandar Lampung</span>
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
                <span>info@ayokelampung.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[10px] font-black uppercase tracking-widest">
          <p>© 2024 Ayo Ke Lampung. Official Joint Partner of Garuda Indonesia & Traveloka.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">API</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
