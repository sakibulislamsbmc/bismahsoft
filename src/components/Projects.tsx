import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { ExternalLink, Play } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Work' },
  { id: 'graphic', name: 'Graphic Design' },
  { id: 'video', name: 'Video Editing' },
  { id: 'web', name: 'Web Development' },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data));
  }, []);

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Recent Projects</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Explore our latest creations across design, video, and technology.</p>
        </div>

        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-semibold transition-all",
                activeCategory === cat.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-slate-50 rounded-3xl overflow-hidden border border-slate-100"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  {project.type === 'image' ? (
                    <img 
                      src={project.content} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                      <Play className="text-white w-12 h-12 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <h3 className="text-white text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-white/70 text-sm mb-4 line-clamp-2">{project.description}</p>
                    <a 
                      href={project.type === 'video' ? project.content : '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary font-bold text-sm"
                    >
                      View Project <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <p>No projects found in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
