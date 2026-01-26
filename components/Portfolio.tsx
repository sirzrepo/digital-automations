
import React from 'react';

const webVerticals = [
  { title: 'D2C E-commerce', tag: 'HEADLESS NEXT.JS', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200' },
  { title: 'SaaS Platforms', tag: 'DASHBOARDS', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200' },
  { title: 'Luxury Hospitality', tag: 'IMMERSIVE WEB', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200' },
  { title: 'Fintech Dashboards', tag: 'SECURE INFRA', img: 'https://images.unsplash.com/photo-1551288049-bbda4865cda1?auto=format&fit=crop&q=80&w=1200' },
  { title: 'Content Portals', tag: 'HEADLESS CMS', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200' },
  { title: 'Real Estate Maps', tag: 'GEOSPATIAL', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200' },
  { title: 'Health & Wellness', tag: 'BOOKING SYSTEMS', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200' },
  { title: 'Professional Services', tag: 'LEAD GEN', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200' },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 bg-slate-100/50">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight text-slate-900">Industry-Leading Architecture.</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">Don't settle for templates. Build a custom digital foundation that positions your brand as a market leader.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {webVerticals.map((v, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="overflow-hidden mb-6 bg-white rounded-xl shadow-lg border border-gray-200 transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-2xl">
                <img src={v.img} alt={v.title} className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 group-hover:scale-110" />
              </div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-blue-600 font-black mb-3">{v.tag}</p>
              <h5 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                {v.title}
              </h5>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
