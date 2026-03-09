import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[95%] max-w-7xl rounded-2xl",
      isScrolled ? "glass py-3" : "bg-transparent py-5 border-transparent"
    )}>
      <div className="px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
          Bismahsoft<span className="text-primary"> LTD</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {['Projects', 'Services', 'Collaboration', 'Idea Hub'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 flex items-center gap-2 group">
            Get Started
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </nav>

        <button className="md:hidden text-slate-900">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}
