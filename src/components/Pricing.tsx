import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const packages = [
  {
    name: "Creative Starter",
    price: "49,999",
    description: "Perfect for startups looking for a professional digital presence.",
    features: ["Logo Design", "Basic Video Editing", "Single Page Website", "Social Media Graphics", "2 Revisions"],
    popular: false
  },
  {
    name: "Agency Pro",
    price: "1,29,999",
    description: "Comprehensive solution for growing businesses and brands.",
    features: ["Full Brand Identity", "Premium Video Production", "Multi-page Web App", "Meta Marketing Strategy", "Unlimited Revisions"],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored strategies for large scale organizations and complex needs.",
    features: ["Custom UI/UX Research", "4K Video Commercials", "E-commerce Solutions", "Dedicated Project Manager", "24/7 Priority Support"],
    popular: false
  }
];

export default function Pricing() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Service Packages</h2>
          <p className="text-slate-500 font-medium">Transparent pricing for premium digital services in BDT.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {packages.map((pkg, idx) => (
            <motion.div 
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              animate={{
                scale: hoveredIndex === idx ? 1.05 : 1,
                filter: hoveredIndex !== null && hoveredIndex !== idx ? 'blur(4px)' : 'blur(0px)',
                opacity: hoveredIndex !== null && hoveredIndex !== idx ? 0.6 : 1,
              }}
              transition={{ duration: 0.4 }}
              className={cn(
                "relative p-10 rounded-[2.5rem] border transition-all duration-500 glass",
                pkg.popular 
                  ? "bg-slate-900 text-white border-slate-800 shadow-2xl z-10" 
                  : "bg-white text-slate-900 border-slate-100 shadow-sm"
              )}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">{pkg.price === 'Custom' ? '' : '৳'}{pkg.price}</span>
                {pkg.price !== 'Custom' && <span className={cn("text-sm font-medium", pkg.popular ? "text-slate-400" : "text-slate-500")}>/project</span>}
              </div>
              <p className={cn("text-sm mb-8 leading-relaxed font-medium", pkg.popular ? "text-slate-400" : "text-slate-500")}>
                {pkg.description}
              </p>
              <div className="space-y-4 mb-10">
                {pkg.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-medium">
                    <div className={cn("w-5 h-5 rounded-full flex items-center justify-center", pkg.popular ? "bg-primary/20 text-primary" : "bg-primary/10 text-primary")}>
                      <Check size={12} strokeWidth={3} />
                    </div>
                    {f}
                  </div>
                ))}
              </div>
              <button className={cn(
                "w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group",
                pkg.popular 
                  ? "bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20" 
                  : "bg-slate-100 text-slate-900 hover:bg-primary hover:text-white"
              )}>
                Choose Plan
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
