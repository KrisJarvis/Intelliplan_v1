import React, { useState } from 'react';
import { Tabs, Tab, Box, Slider, Button } from '@mui/material';
import TimelineIcon from '@mui/icons-material/Timeline';
import SpeedIcon from '@mui/icons-material/Speed';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceArea } from 'recharts';

// Dummy data for demand chart
const demandData = [
  { month: 'Jan', baseline: 120, actual: 118 },
  { month: 'Feb', baseline: 150, actual: 155 },
  { month: 'Mar', baseline: 180, actual: 172 },
  { month: 'Apr', baseline: 220, actual: 215 },
  { month: 'May', baseline: 270, actual: 280 },
  { month: 'Jun', baseline: 310, actual: 305 },
  { month: 'Jul', baseline: 360, actual: 358 },
];

export default function FeaturesShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const [confidence, setConfidence] = useState(90);
  const [costConstraint, setCostConstraint] = useState(50000);
  const [copilotChat, setCopilotChat] = useState([
    { sender: 'ai', text: 'Hi! I am your IntelliPlan Planner Co-Pilot. Ask me anything about your inventory or demand forecasts.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Chat copilot action
  const handleCopilotPrompt = (promptText, replyText) => {
    if (isTyping) return;
    setCopilotChat(prev => [...prev, { sender: 'user', text: promptText }]);
    setIsTyping(true);

    setTimeout(() => {
      setCopilotChat(prev => [...prev, { sender: 'ai', text: replyText }]);
      setIsTyping(false);
    }, 1200);
  };

  // Mathematical forecast upper/lower bounds based on confidence slider
  const adjustedChartData = demandData.map(d => {
    const factor = (100 - confidence) * 0.45;
    return {
      ...d,
      upper: Math.round(d.baseline + factor),
      lower: Math.max(0, Math.round(d.baseline - factor)),
    };
  });

  return (
    <section id="how-it-works" className="w-full py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Setup Steps Section */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <span className="text-xs font-medium text-brand-blue uppercase tracking-widest">How it works</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark">
            Get started in three steps
          </h2>
          <p className="font-sans text-slate-500 max-w-xl">
            Connect your data, configure your models, and start planning.
          </p>
        </div>

        {/* 3 Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex gap-4">
            <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center font-display font-bold text-brand-blue shrink-0">
              01
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-brand-dark mb-1">Precision Forecasting</h3>
              <p className="font-sans text-sm text-slate-500 leading-relaxed">
                IntelliPlan’s ensemble algorithms test your data against a library of best-in-class models to select the highest-performing baseline for your specific KPIs.
              </p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex gap-4">
            <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center font-display font-bold text-brand-blue shrink-0">
              02
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-brand-dark mb-1">External Signal Integration</h3>
              <p className="font-sans text-sm text-slate-500 leading-relaxed">
                Layer in external macro variables like weather patterns, holidays, or economic indices that impact your demand, with built-in anomaly detection.
              </p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex gap-4">
            <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center font-display font-bold text-brand-blue shrink-0">
              03
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-brand-dark mb-1">Strategic Optimization</h3>
              <p className="font-sans text-sm text-slate-500 leading-relaxed">
                Input your real-world limitations—budget caps, warehouse space, or lead times—and let the Optimization Engine find the mathematically best operational plan.
              </p>
            </div>
          </div>
        </div>

        {/* Workspace Feature Tabs */}
        <div className="bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-100 relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-8">
            <div>
              <h3 className="font-display font-bold text-2xl text-brand-dark">Interactive Decision Sandbox</h3>
              <p className="font-sans text-xs text-slate-400">Play with the modules to see how the engine updates forecasts and recommendations.</p>
            </div>
            <Box>
              <Tabs 
                value={activeTab} 
                onChange={handleTabChange}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  '& .MuiTabs-indicator': { backgroundColor: '#008AE5' },
                  '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontFamily: 'Inter', color: '#64748b' },
                  '& .Mui-selected': { color: '#008AE5 !important' }
                }}
              >
                <Tab icon={<TimelineIcon />} iconPosition="start" label="Precision Forecasting" />
                <Tab icon={<SpeedIcon />} iconPosition="start" label="Constrained Optimization" />
                <Tab icon={<SmartToyIcon />} iconPosition="start" label="Planner Co-Pilot" />
              </Tabs>
            </Box>
          </div>

          {/* TAB CONTENT 0: Forecasting */}
          {activeTab === 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex flex-col gap-5">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-50 self-start px-2 py-0.5 rounded">Phase 1</span>
                <h4 className="font-display font-semibold text-xl text-slate-800">Adjust Forecasting Confidence</h4>
                <p className="font-sans text-sm text-slate-500 leading-relaxed">
                  IntelliPlan’s forecasting module goes beyond simple regressions. It uses an ensemble approach to ensure your baseline is as accurate as possible, correcting for outliers so future predictions aren't skewed.
                </p>
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-600">Model Confidence Level</span>
                    <span className="text-xs font-bold text-brand-blue">{confidence}%</span>
                  </div>
                  <Slider 
                    value={confidence} 
                    onChange={(e, val) => setConfidence(val)} 
                    min={70} 
                    max={98} 
                    step={1}
                    sx={{ color: '#008AE5' }}
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-1">
                    <span>Relaxed Safety Stock</span>
                    <span>Aggressive Buffer</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white h-72 sm:h-96 relative">
                <div className="absolute top-4 right-4 bg-slate-800 border border-slate-700 rounded-md px-2.5 py-1 text-[10px] font-mono text-slate-300 z-10 flex gap-2">
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-brand-blue" /> Actual</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-purple-400" /> Ensemble Forecast</span>
                </div>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={adjustedChartData} margin={{ top: 20, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#fff' }} />
                    <Line type="monotone" dataKey="actual" stroke="#008AE5" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="baseline" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                    <Line type="monotone" dataKey="upper" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" dot={false} opacity={0.5} />
                    <Line type="monotone" dataKey="lower" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" dot={false} opacity={0.5} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* TAB CONTENT 1: Optimization */}
          {activeTab === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex flex-col gap-5">
                <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 self-start px-2 py-0.5 rounded">Phase 2</span>
                <h4 className="font-display font-semibold text-xl text-slate-800">Solve Constraints & Allocations</h4>
                <p className="font-sans text-sm text-slate-500 leading-relaxed">
                  A forecast is only as valuable as the plan it informs. The Optimization Engine takes over to solve your most complex resource limits, labor allocation, and multi-node inventory logistics.
                </p>
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-600">Monthly Procurement Cap</span>
                    <span className="text-xs font-bold text-brand-blue">${costConstraint.toLocaleString()}</span>
                  </div>
                  <Slider 
                    value={costConstraint} 
                    onChange={(e, val) => setCostConstraint(val)} 
                    min={20000} 
                    max={120000} 
                    step={5000}
                    sx={{ color: '#10b981' }}
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-1">
                    <span>Low Budget</span>
                    <span>High Capacity</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white h-72 sm:h-96 overflow-y-auto">
                <h5 className="text-xs font-bold text-slate-300 font-display uppercase tracking-wider mb-4">Constrained Allocation Optimizer (live solving...)</h5>
                
                <div className="border border-slate-800 rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-slate-850 text-[11px] sm:text-xs">
                    <thead className="bg-slate-800 text-slate-400 font-bold uppercase">
                      <tr>
                        <th className="px-4 py-2 text-left">SKU Node</th>
                        <th className="px-4 py-2 text-right">Target Demand</th>
                        <th className="px-4 py-2 text-right">Standard Order</th>
                        <th className="px-4 py-2 text-right">MUI-Optimized Order</th>
                        <th className="px-4 py-2 text-right">Est. Cost Saving</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-200">SKU-A810 (Chicago Node)</td>
                        <td className="px-4 py-3 text-right">4,500 units</td>
                        <td className="px-4 py-3 text-right">4,500</td>
                        <td className="px-4 py-3 text-right text-brand-blue font-bold">{Math.round(costConstraint * 0.05).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-500 font-bold">$1,240</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-200">SKU-B204 (Dallas Node)</td>
                        <td className="px-4 py-3 text-right">12,200 units</td>
                        <td className="px-4 py-3 text-right">12,200</td>
                        <td className="px-4 py-3 text-right text-brand-blue font-bold">{Math.round(costConstraint * 0.12).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-500 font-bold">$3,150</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-200">SKU-C119 (Seattle Node)</td>
                        <td className="px-4 py-3 text-right">6,800 units</td>
                        <td className="px-4 py-3 text-right">6,800</td>
                        <td className="px-4 py-3 text-right text-brand-blue font-bold">{Math.round(costConstraint * 0.07).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-500 font-bold">$1,850</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-200">SKU-F550 (Boston Node)</td>
                        <td className="px-4 py-3 text-right">24,000 units</td>
                        <td className="px-4 py-3 text-right">24,000</td>
                        <td className="px-4 py-3 text-right text-brand-blue font-bold">{Math.round(costConstraint * 0.22).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-500 font-bold">$6,400</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 flex justify-between items-center bg-slate-800/50 border border-slate-800 rounded-lg p-3">
                  <div>
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase">Total Estimated Savings</span>
                    <span className="text-base font-bold text-green-400">${Math.round(costConstraint * 0.28).toLocaleString()} / year</span>
                  </div>
                  <Button variant="contained" color="success" size="small" sx={{ textTransform: 'none', fontWeight: 600, fontSize: '11px', fontFamily: 'Inter' }}>
                    Export Allocation Sheet
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT 2: Copilot Chat */}
          {activeTab === 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex flex-col gap-5">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 self-start px-2 py-0.5 rounded">Planner Co-Pilot</span>
                <h4 className="font-display font-semibold text-xl text-slate-800">Agentic AI Prompting</h4>
                <p className="font-sans text-sm text-slate-500 leading-relaxed">
                  Interact with the Planner Co-Pilot. Ask natural language questions about your operational parameters, model recommendations, or weather anomalies.
                </p>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Click to Test Prompts:</span>
                  <button 
                    onClick={() => handleCopilotPrompt("Is our safety stock sufficient for the upcoming winter storm?", "Analyzing national weather overlay... Winter Storm Jonas is modeled to delay Midwest shipping by 48h. Chicago Hub safety stock is currently at 88%. I suggest bumping it to 94% to mitigate stockout risks.")}
                    className="text-left text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 hover:border-brand-blue hover:bg-slate-100/50 transition-colors font-medium text-slate-700"
                  >
                    "Is our safety stock sufficient for the upcoming winter storm?"
                  </button>
                  <button 
                    onClick={() => handleCopilotPrompt("Suggest markdown strategies for seasonal products", "Optimizing markdown matrix... Based on carrying costs, a 15% markdown starting July 1st will unlock $18,400 in cash flow while preserving a 22% margin baseline. Run simulation?")}
                    className="text-left text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 hover:border-brand-blue hover:bg-slate-100/50 transition-colors font-medium text-slate-700"
                  >
                    "Suggest markdown strategies for seasonal products"
                  </button>
                </div>
              </div>
              <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white h-72 sm:h-96 flex flex-col justify-between">
                
                {/* Chat Log */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4 scrollbar-thin scrollbar-thumb-slate-800">
                  {copilotChat.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-md rounded-xl p-3 text-xs leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-brand-blue text-white rounded-br-none' 
                          : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-slate-800 text-slate-400 border border-slate-700 rounded-xl p-3 text-xs rounded-bl-none animate-pulse">
                        Co-Pilot is thinking...
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="flex gap-2 border-t border-slate-800 pt-3">
                  <input 
                    type="text" 
                    placeholder="Ask Co-Pilot about constraints..." 
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-blue"
                    disabled
                  />
                  <Button variant="contained" disabled sx={{ textTransform: 'none', fontSize: '11px', fontFamily: 'Inter' }}>
                    Send
                  </Button>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
