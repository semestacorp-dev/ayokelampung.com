
import React, { useState } from 'react';
import { Calendar, MapPin, Tag, ChevronRight, Sparkles } from 'lucide-react';
import { LampungEvent } from '../types';

interface EventCalendarProps {
  onMapRequest?: (query: string) => void;
}

const EVENTS_MOCK: LampungEvent[] = [
  {
    id: 'e1',
    name: 'Festival Krakatau 2024',
    date: 'Aug 24 - 26, 2024',
    location: 'Bandar Lampung',
    description: 'The biggest annual cultural event in Lampung featuring masks parades and Krakatau tours.',
    category: 'Festival',
    imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'e2',
    name: 'Lampung Coffee Week',
    date: 'Sep 10, 2024',
    location: 'Elephant Park',
    description: 'Celebrating world-renowned Lampung Robusta with baristas from across the nation.',
    category: 'Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'e3',
    name: 'Pahawang Snorkeling Day',
    date: 'Jun 15, 2024',
    location: 'Pahawang Island',
    description: 'A community-led reef conservation and snorkeling gathering.',
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1544945582-3b466dca8204?auto=format&fit=crop&q=80&w=800'
  }
];

const EventCalendar: React.FC<EventCalendarProps> = ({ onMapRequest }) => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Festival', 'Cultural', 'Sports', 'Modern'];
  const filteredEvents = filter === 'All' ? EVENTS_MOCK : EVENTS_MOCK.filter(e => e.category === filter);

  const handleViewExperience = (location: string) => {
    if (onMapRequest) {
      onMapRequest(location);
    }
  };

  return (
    <section id="experiences" className="py-24 bg-white overflow-hidden reveal">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="mb-10 md:mb-0">
            <div className="flex items-center space-x-2 text-blue-600 font-bold text-xs uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" />
              <span>What's Happening</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 mb-4">Event Calendar</h2>
            <p className="text-slate-500 max-w-lg font-medium">Be part of the vibrant celebrations that define Lampung's identity.</p>
          </div>
          
          <div className="flex overflow-x-auto no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 space-x-3 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap px-8 py-3.5 rounded-2xl text-sm font-black transition-all active:scale-90 ${
                  filter === cat 
                    ? 'bg-blue-900 text-white shadow-xl shadow-blue-900/20 translate-y-[-2px]' 
                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredEvents.map((event) => (
            <div key={event.id} className="group flex flex-col md:flex-row bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 hover:-translate-y-2">
              <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                <img src={event.imageUrl} alt={event.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-6 left-6 glass px-4 py-1.5 rounded-full text-blue-900 text-[10px] font-black uppercase tracking-widest">
                  {event.category}
                </div>
              </div>
              <div className="p-10 flex-1">
                <h3 className="text-2xl font-black text-blue-950 mb-5 group-hover:text-orange-600 transition-colors leading-tight">{event.name}</h3>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center text-slate-600 text-sm font-semibold">
                    <Calendar className="w-5 h-5 mr-3 text-blue-600" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-slate-600 text-sm font-semibold">
                    <MapPin className="w-5 h-5 mr-3 text-blue-600" />
                    {event.location}
                  </div>
                </div>
                <button 
                  onClick={() => handleViewExperience(event.location)}
                  className="w-full md:w-auto bg-white text-blue-900 border border-slate-200 px-8 py-4 rounded-2xl font-black text-sm hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all shadow-sm"
                >
                  View Experience
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventCalendar;
