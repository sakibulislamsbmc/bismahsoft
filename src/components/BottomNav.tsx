import React from 'react';
import { Home, Briefcase, Users, Lightbulb } from 'lucide-react';
import { cn } from '../lib/utils';

export default function BottomNav() {
  return (
    <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
      <div className="glass-dark rounded-full px-6 py-3 flex justify-between items-center shadow-2xl border border-white/10">
        <NavItem icon={<Home size={20} />} label="Home" active />
        <NavItem icon={<Briefcase size={20} />} label="Work" />
        <NavItem icon={<Users size={20} />} label="Join" />
        <NavItem icon={<Lightbulb size={20} />} label="Idea" />
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={cn(
      "flex flex-col items-center gap-1 transition-all",
      active ? "text-primary scale-110" : "text-white/60 hover:text-white"
    )}>
      {icon}
      <span className="text-[10px] font-medium uppercase tracking-widest">{label}</span>
    </button>
  );
}
