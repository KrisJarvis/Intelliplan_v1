import React from 'react';


const companies = [
  'RetailCorp', 'GlobalCPG', 'AeroParts', 'BioPharma Inc.', 'LogisticsHub', 
  'Nordic ATS', 'WestWarehouses', 'SupplyChain Ltd', 'ApexStores', 'DelphiFreight'
];

export default function LogoTicker() {
  return (
    <div className="w-full bg-white py-12 border-y border-slate-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8 flex flex-col items-center gap-3">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Trusted by teams at</span>
        <h2 className="font-display font-bold text-xl sm:text-2xl text-brand-dark">
          Companies using IntelliPlan
        </h2>
      </div>

      {/* Marquee Banner */}
      <div className="w-full flex overflow-x-hidden relative select-none">
        {/* Shadow Overlays to fade edges */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scroll list double wrapper to make continuous loop */}
        <div className="flex gap-16 items-center whitespace-nowrap animate-scroll py-2">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="font-display font-semibold text-lg tracking-wider uppercase">{company}</span>
            </div>
          ))}
          {/* Double content for seamless looping */}
          {companies.map((company, index) => (
            <div key={`dup-${index}`} className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="font-display font-semibold text-lg tracking-wider uppercase">{company}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
