import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Code, Palette, Video, Megaphone, ArrowRight } from 'lucide-react';

const opportunities = [
  { icon: <Palette size={24} />, title: "Graphic Design", type: "Internship / Project" },
  { icon: <Video size={24} />, title: "Video Editing", type: "Project-based" },
  { icon: <Code size={24} />, title: "Web Development", type: "Internship / Project" },
  { icon: <Megaphone size={24} />, title: "Meta Marketing", type: "Internship" },
];

export default function Collaboration() {
  return (
    <section id="collaboration" className="py-24 bg-t9-blue relative overflow-hidden">
      {/* Deep Blue Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-t9-blue via-[#001a33] to-black opacity-90" />
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
              Join Our <br />
              <span className="text-primary">Journey.</span>
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-lg leading-relaxed font-medium">
              We're always looking for talented creators to join our mission. Whether you're a student looking for an internship or a pro seeking project-based work, we want to hear from you.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary-dark transition-all shadow-2xl shadow-primary/40 flex items-center gap-3 group">
                <Briefcase size={20} />
                Apply Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/5 text-white px-8 py-4 rounded-full font-bold border border-white/10 hover:bg-white/10 transition-all flex items-center gap-3 backdrop-blur-sm">
                <GraduationCap size={20} />
                Internship Program
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {opportunities.map((op, idx) => (
              <motion.div
                key={idx}
                whileHover={{ 
                  y: -10, 
                  rotateX: 5, 
                  rotateY: 5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] transition-all duration-300 transform-gpu"
              >
                <div className="text-primary mb-6 bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center">
                  {op.icon}
                </div>
                <h4 className="text-white font-bold text-xl mb-2">{op.title}</h4>
                <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">{op.type}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
