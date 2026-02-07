
import React from 'react';
import { TreePine, Waves, Landmark, Utensils, ChevronRight } from 'lucide-react';

const CategoryHighlight: React.FC = () => {
  const categories = [
    { 
      title: 'Wildlife', 
      icon: TreePine, 
      desc: 'Way Kambas safaris.', 
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      href: '#destinations' 
    },
    { 
      title: 'Beaches', 
      icon: Waves, 
      desc: 'Pahawang & Kiluan.', 
      color: 'bg-sky-50 text-sky-600 border-sky-100',
      href: '#destinations'
    },
    { 
      title: 'Culture', 
      icon: Landmark, 
      desc: 'Tapis & Traditions.', 
      color: 'bg-orange-50 text-orange-600 border-orange-100',
      href: '#experiences'
    },
    { 
      title: 'Culinary', 
      icon: Utensils, 
      desc: 'Seruit & Local Coffee.', 
      color: 'bg-amber-50 text-amber-600 border-amber-100',
      href: '#map-discovery'
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-black text-slate-900">Explore by Interest</h2>
          <a href="#destinations" className="text-orange-600 font-bold text-sm flex items-center hover:translate-x-1 transition-transform">
            See all <ChevronRight className="w-4 h-4 ml-1" />
          </a>
        </div>
        
        <div className="flex md:grid md:grid-cols-4 gap-6 overflow-x-auto no-scrollbar pb-6 -mx-6 px-6 md:mx-0 md:px-0">
          {categories.map((cat, idx) => (
            <a 
              key={idx} 
              href={cat.href}
              className="group flex-shrink-0 w-64 md:w-auto p-8 rounded-[2.5rem] border border-slate-100 hover:border-orange-200 hover:shadow-2xl hover:shadow-orange-100 transition-all duration-500 bg-white hover:-translate-y-2 cursor-pointer"
            >
              <div className={`${cat.color} w-16 h-16 rounded-[1.5rem] border-2 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                <cat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">{cat.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{cat.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryHighlight;
