import React from 'react';
import { Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import NetworkCellIcon from '@mui/icons-material/NetworkCell';
import BadgePercentIcon from '@mui/icons-material/Percent';
import SparklesIcon from '@mui/icons-material/AutoAwesome';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const chartData = [
  { day: 'Mon', actual: 4000, forecast: 4100 },
  { day: 'Tue', actual: 4500, forecast: 4300 },
  { day: 'Wed', actual: 5100, forecast: 4900 },
  { day: 'Thu', actual: 4800, forecast: 5200 },
  { day: 'Fri', actual: 5900, forecast: 5800 },
  { day: 'Sat', actual: 7000, forecast: 6700 },
  { day: 'Sun', actual: 8200, forecast: 8000 },
];

export default function Hero() {
  const handleScrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative w-full pt-32 pb-20 overflow-hidden bg-gradient-to-b from-[#e0f2fe]/40 via-[#f8fafc] to-white">
      {/* Decorative Glow Circles */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full opacity-15 blur-[120px] bg-gradient-to-tr from-brand-blue to-purple-400 pointer-events-none" />


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Column (Text & CTAs) */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1 bg-[#008AE5]/10 border border-[#008AE5]/20 rounded-full text-xs font-semibold text-brand-blue">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              Azure-Native Enterprise Platform
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-brand-dark">
              Forecasting That <br className="hidden sm:block" />
              <span className="hero-ai-gradient">Actually Works</span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              IntelliPlan is a dual-purpose intelligence platform that combines state-of-the-art machine learning forecasting with a powerful constrained-optimization engine. Deployed securely within your own Azure environment.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-2">
              <a 
                href="https://marketplace.microsoft.com/en-us/product/saas/intellimark.intelliplan?tab=overview&signInModalType=1&ctaType=7"
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  fullWidth
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    backgroundColor: '#008AE5',
                    borderRadius: '10px',
                    px: 4,
                    py: 1.5,
                    boxShadow: '0 4px 20px rgba(0, 138, 229, 0.3)',
                    '&:hover': {
                      backgroundColor: '#0071DB',
                    }
                  }}
                >
                  Get This App
                </Button>
              </a>

              <Button
                variant="outlined"
                onClick={handleScrollToContact}
                sx={{
                  width: { xs: '100%', sm: 'auto' },
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: '#144A6D',
                  borderColor: '#144A6D/30',
                  borderRadius: '10px',
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    borderColor: '#144A6D',
                    backgroundColor: 'rgba(20, 74, 109, 0.04)',
                  }
                }}
              >
                Request a Demo
              </Button>
            </div>
          </div>

          {/* Hero Right Column (Interactive / Dynamic Dashboard Mockup) */}
          <div className="lg:col-span-6 relative w-full flex justify-center">
            <div className="w-full max-w-xl glass-card rounded-2xl shadow-2xl shadow-brand-blue/10 border border-white/60 p-5">
              {/* Fake Window Header */}
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-200/50">
                <span className="text-xs font-medium text-slate-500 font-sans tracking-wide">Live Dashboard</span>
                <div className="flex items-center gap-1 bg-[#008AE5]/10 px-2.5 py-0.5 rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                  <span className="text-[10px] font-bold text-brand-blue font-sans">Azure Secure Connected</span>
                </div>
              </div>

              {/* Fake Dashboard Body Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Forecast Accuracy</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-slate-800">96.8%</span>
                    <span className="text-[10px] font-bold text-green-500 flex items-center"><ArrowUpwardIcon style={{ fontSize: 10 }} /> +4.2%</span>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Stockout Reductions</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-slate-800">-84.5%</span>
                    <span className="text-[10px] font-bold text-green-500">Target Met</span>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Unnecessary Stock</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-slate-800">22.1k SKU</span>
                    <span className="text-[10px] font-bold text-brand-blue">Optimized</span>
                  </div>
                </div>
              </div>

              {/* Chart Mockup */}
              <div className="w-full h-44 bg-slate-50 border border-slate-100 rounded-xl p-3">
                <span className="text-xs font-bold text-slate-700 block mb-2">Precision Demand Forecast vs Actuals</span>
                <ResponsiveContainer width="100%" height="85%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="actualGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#008AE5" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#008AE5" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="forecastGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" hide />
                    <YAxis hide />
                    <Tooltip />
                    <Area type="monotone" dataKey="actual" stroke="#008AE5" strokeWidth={2} fillOpacity={1} fill="url(#actualGlow)" />
                    <Area type="monotone" dataKey="forecast" stroke="#a855f7" strokeWidth={2} strokeDasharray="3 3" fillOpacity={1} fill="url(#forecastGlow)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Planner Co-Pilot Pane */}
              <div className="mt-4 bg-slate-900 rounded-xl p-3 text-white border border-slate-800">
                <div className="flex items-center gap-1.5 mb-2">
                  <SparklesIcon sx={{ fontSize: 14, color: '#00ADFF' }} />
                  <span className="text-[10px] font-bold text-slate-300 font-display">Planner Co-Pilot</span>
                </div>
                <p className="text-[11px] font-sans text-slate-300 bg-slate-800/80 p-2 rounded-lg leading-relaxed border border-slate-700/50">
                  "Based on anomaly detection, a weather pattern spike is expected Friday. I recommend increasing local safety stock by 12% to prevent stockouts."
                </p>
                <div className="flex justify-end gap-1.5 mt-2">
                  <button className="text-[9px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-400 hover:text-white transition-colors">Discard</button>
                  <button className="text-[9px] bg-brand-blue px-2 py-0.5 rounded font-bold hover:bg-brand-blue-dark transition-colors">Apply Decision</button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-24">
          
          <div className="bg-white border border-slate-100 hover:border-brand-blue/30 rounded-2xl p-6 glow-hover flex flex-col gap-3 shadow-md shadow-slate-100/50">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-brand-blue">
              <TrendingUpIcon />
            </div>
            <h3 className="font-display font-semibold text-lg text-brand-dark">AI Forecasting & Demand</h3>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              Ensemble machine learning algorithms and external signals integration (weather, macro indices) for extreme accuracy.
            </p>
          </div>

          <div className="bg-white border border-slate-100 hover:border-brand-blue/30 rounded-2xl p-6 glow-hover flex flex-col gap-3 shadow-md shadow-slate-100/50">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-600">
              <NetworkCellIcon />
            </div>
            <h3 className="font-display font-semibold text-lg text-brand-dark">Replenishment & Supply</h3>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              Multi-node safety stock balancing and resource allocation models, solving complicated constraints effortlessly.
            </p>
          </div>

          <div className="bg-white border border-slate-100 hover:border-brand-blue/30 rounded-2xl p-6 glow-hover flex flex-col gap-3 shadow-md shadow-slate-100/50">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600">
              <BadgePercentIcon />
            </div>
            <h3 className="font-display font-semibold text-lg text-brand-dark">Pricing & Markdown</h3>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              Simulate dynamic pricing strategies and markdown optimizations in real time to maximize margins and reduce carrying costs.
            </p>
          </div>

          <div className="bg-white border border-slate-100 hover:border-brand-blue/30 rounded-2xl p-6 glow-hover flex flex-col gap-3 shadow-md shadow-slate-100/50">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
              <SparklesIcon />
            </div>
            <h3 className="font-display font-semibold text-lg text-brand-dark">Planner Co-Pilot</h3>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              Agentic AI workflows that monitor metrics in real time and automatically suggest actionable resolutions to stakeholders.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
