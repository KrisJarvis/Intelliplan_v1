import React, { useState } from 'react';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { IconButton } from '@mui/material';

const testimonials = [
  {
    quote: "Migrating from our Excel demand templates to IntelliPlan saved us hundreds of man-hours. In just the first quarter, we reduced out-of-stocks by 55% during peak holiday promotions.",
    author: "Sarah Jenkins",
    role: "VP of Supply Chain, ApexStores",
    avatar: "SJ"
  },
  {
    quote: "Since IntelliPlan runs directly in our Azure tenant, our security review was completed in a single afternoon. The data sovereignty model is a absolute game-changer for enterprise SaaS.",
    author: "Marcus Vance",
    role: "Director of Enterprise Infrastructure, DelphiFreight",
    avatar: "MV"
  },
  {
    quote: "The constrained optimization engine handles our complex warehouse capacity limit rules seamlessly. We have decreased our excess holding inventory by 22% without impacting service levels.",
    author: "Elena Rostov",
    role: "Head of Retail Operations, GlobalCPG",
    avatar: "ER"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const active = testimonials[index];

  return (
    <section className="w-full py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-8">
        
        {/* Big quote icon */}
        <div className="w-16 h-16 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
          <FormatQuoteIcon sx={{ fontSize: 32 }} />
        </div>

        {/* Quote text */}
        <blockquote className="font-display font-medium text-xl sm:text-2xl text-brand-dark leading-relaxed">
          "{active.quote}"
        </blockquote>

        {/* Divider */}
        <div className="w-12 h-0.5 bg-brand-blue/30 rounded" />

        {/* User Info */}
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-blue to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
            {active.avatar}
          </div>
          <div>
            <cite className="not-italic font-display font-semibold text-slate-800 block text-base">{active.author}</cite>
            <span className="text-xs text-slate-400 font-medium">{active.role}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 mt-4">
          <IconButton 
            onClick={handlePrev} 
            sx={{ 
              border: '1px solid rgba(0,0,0,0.08)', 
              '&:hover': { backgroundColor: 'rgba(0,138,229,0.05)' } 
            }}
          >
            <ArrowBackIcon sx={{ fontSize: 18, color: '#144A6D' }} />
          </IconButton>
          <div className="flex gap-1">
            {testimonials.map((_, i) => (
              <span 
                key={i} 
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-brand-blue' : 'bg-slate-200'}`} 
              />
            ))}
          </div>
          <IconButton 
            onClick={handleNext}
            sx={{ 
              border: '1px solid rgba(0,0,0,0.08)', 
              '&:hover': { backgroundColor: 'rgba(0,138,229,0.05)' } 
            }}
          >
            <ArrowForwardIcon sx={{ fontSize: 18, color: '#144A6D' }} />
          </IconButton>
        </div>

      </div>
    </section>
  );
}
