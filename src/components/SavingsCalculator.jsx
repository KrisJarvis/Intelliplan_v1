import React, { useState } from 'react';
import { Slider, Box, Typography, Button } from '@mui/material';

import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

export default function SavingsCalculator() {
  const [revenue, setRevenue] = useState(1000000); // Default $1M monthly revenue
  const [stockout, setStockout] = useState(10); // Default 10% stockouts
  const [excess, setExcess] = useState(15); // Default 15% excess stock carrying cost

  // Calculations:
  // 1. Recovered stockout revenue: IntelliPlan typically reduces stockouts by 60%
  const annualRevenue = revenue * 12;
  const lostRevenue = annualRevenue * (stockout / 100);
  const recoveredRevenue = lostRevenue * 0.60;

  // 2. Unlocked cash carrying cost: IntelliPlan typically optimizes stock by 25%
  const inventoryValue = annualRevenue * 0.35; // inventory value is approx 35% of revenue
  const holdingCost = inventoryValue * (excess / 100);
  const carryingSavings = holdingCost * 0.25;

  const totalSavings = Math.round(recoveredRevenue + carryingSavings);

  return (
    <section id="calculator" className="w-full py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <span className="text-xs font-medium text-green-600 uppercase tracking-widest">Savings estimate</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark">
            See what IntelliPlan could save you
          </h2>
          <p className="font-sans text-slate-500 max-w-xl">
            See how much cash flow you can unlock and revenue you can recover by replacing spreadsheets with IntelliPlan.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Sliders Card (Left) */}
          <div className="lg:col-span-7 bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 shadow-md flex flex-col gap-8 justify-center">
            
            {/* Monthly Revenue */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Monthly Revenue</span>
                <span className="text-base font-bold text-brand-blue">${revenue.toLocaleString()}</span>
              </div>
              <Slider 
                value={revenue} 
                onChange={(e, val) => setRevenue(val)} 
                min={50000} 
                max={5000000} 
                step={50000}
                sx={{ color: '#008AE5' }}
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>$50k</span>
                <span>$5M+</span>
              </div>
            </div>

            {/* Stockout Rate */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Current Stockout Rate</span>
                <span className="text-base font-bold text-brand-blue">{stockout}%</span>
              </div>
              <Slider 
                value={stockout} 
                onChange={(e, val) => setStockout(val)} 
                min={2} 
                max={30} 
                step={1}
                sx={{ color: '#008AE5' }}
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>2% (Low)</span>
                <span>30% (High)</span>
              </div>
            </div>

            {/* Carrying Costs */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Carrying Cost of Inventory</span>
                <span className="text-base font-bold text-brand-blue">{excess}%</span>
              </div>
              <Slider 
                value={excess} 
                onChange={(e, val) => setExcess(val)} 
                min={5} 
                max={40} 
                step={1}
                sx={{ color: '#008AE5' }}
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>5% (Healthy)</span>
                <span>40% (Excessive)</span>
              </div>
            </div>

          </div>

          {/* Results Card (Right) */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-brand-dark to-brand-dark-deep text-white rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-between border border-slate-800">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-bright">Projected Annual Impact</span>
              
              <div className="flex flex-col gap-1 pb-4 border-b border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Recovered Stockout Revenue (60% Red.)</span>
                <span className="text-xl font-bold text-slate-200">${Math.round(recoveredRevenue).toLocaleString()}</span>
              </div>

              <div className="flex flex-col gap-1 pb-4 border-b border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Carrying Cost Savings (25% Stock Opt.)</span>
                <span className="text-xl font-bold text-slate-200">${Math.round(carryingSavings).toLocaleString()}</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs text-slate-400 font-medium">Estimated Combined Savings</span>
                <span className="text-4xl font-extrabold text-green-400">${totalSavings.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                *Estimates are calculated based on typical historical gains of 60% stockout reductions and 25% average holding stock optimization.
              </p>
              
              <Button 
                variant="contained" 
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                endIcon={<ArrowRightAltIcon />}
                sx={{ 
                  textTransform: 'none', 
                  fontWeight: 700, 
                  backgroundColor: '#008AE5',
                  borderRadius: '10px',
                  py: 1.5,
                  fontFamily: 'Inter',
                  boxShadow: '0 4px 14px rgba(0, 138, 229, 0.3)',
                  '&:hover': { backgroundColor: '#0071DB' }
                }}
              >
                Unlock Your Savings
              </Button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
