import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, Trash2, Video, Image as ImageIcon, LogOut, MessageSquare, User, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import toast from 'react-hot-toast';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [projects, setProjects] = useState<any[]>([]);
  const [feedback, setFeedback] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'projects' | 'feedback' | 'testimonials'>('projects');

  const [newProject, setNewProject] = useState({
    title: '',
    category: 'web',
    type: 'image',
    content: '',
    description: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    fetchData();
  };

  const fetchData = async () => {
    try {
      const projRes = await fetch('/api/projects');
      const projData = await projRes.json();
      setProjects(projData);

      const feedRes = await fetch(`/api/feedback?password=${password}`);
      if (feedRes.ok) {
        const feedData = await feedRes.json();
        setFeedback(feedData);
      }

      const testRes = await fetch('/api/testimonials');
      const testData = await testRes.json();
      setTestimonials(testData);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newProject, password })
      });
      if (res.ok) {
        toast.success('Project added successfully');
        setNewProject({ title: '', category: 'web', type: 'image', content: '', description: '' });
        fetchData();
      }
    } catch (err) {
      toast.error('Error adding project');
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      if (res.ok) {
        toast.success('Project deleted');
        fetchData();
      }
    } catch (err) {
      toast.error('Error deleting project');
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      if (res.ok) {
        toast.success('Testimonial deleted');
        fetchData();
      }
    } catch (err) {
      toast.error('Error deleting testimonial');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProject({ ...newProject, content: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100"
        >
          <h1 className="text-2xl font-bold mb-6 text-center">Admin Access</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold text-primary">Bismahsoft LTD Admin</h1>
          <div className="flex gap-2">
            {[
              { id: 'projects', label: 'Projects' },
              { id: 'feedback', label: 'Feedback' },
              { id: 'testimonials', label: 'Reviews' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-4 py-1 rounded-full text-sm font-medium transition-all",
                  activeTab === tab.id ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-100"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <button 
          onClick={() => setIsAuthenticated(false)}
          className="text-slate-500 hover:text-red-500 transition-colors"
        >
          <LogOut size={20} />
        </button>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Plus size={20} /> Add New Project
                </h2>
                <form onSubmit={handleAddProject} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Title</label>
                    <input 
                      type="text" 
                      value={newProject.title}
                      onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
                      <select 
                        value={newProject.category}
                        onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none"
                      >
                        <option value="graphic">Graphic Design</option>
                        <option value="video">Video Editing</option>
                        <option value="web">Web Development</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Type</label>
                      <select 
                        value={newProject.type}
                        onChange={(e) => setNewProject({...newProject, type: e.target.value as any})}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none"
                      >
                        <option value="image">Image</option>
                        <option value="video">Video Link</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      {newProject.type === 'image' ? 'Upload Image' : 'Video URL'}
                    </label>
                    {newProject.type === 'image' ? (
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                      />
                    ) : (
                      <input 
                        type="url" 
                        value={newProject.content}
                        onChange={(e) => setNewProject({...newProject, content: e.target.value})}
                        placeholder="https://youtube.com/..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Description</label>
                    <textarea 
                      value={newProject.description}
                      onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20 h-24 resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                  >
                    Publish Project
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 group">
                    <div className="aspect-video bg-slate-100 relative">
                      {project.type === 'image' ? (
                        <img src={project.content} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <Video size={48} />
                        </div>
                      )}
                      <button 
                        onClick={() => handleDeleteProject(project.id)}
                        className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-slate-800">{project.title}</h3>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-slate-100 rounded-full text-slate-500">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 line-clamp-2">{project.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'feedback' && (
          <div className="space-y-4">
            {feedback.length === 0 ? (
              <div className="text-center py-20 text-slate-400">
                <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
                <p>No ideas shared yet.</p>
              </div>
            ) : (
              feedback.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2 text-primary">
                      <MessageSquare size={18} />
                      <span className="font-bold">New Idea / Subscription</span>
                    </div>
                    <span className="text-xs text-slate-400">{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-slate-700 mb-4 text-lg leading-relaxed italic">"{item.idea}"</p>
                  {item.email && (
                    <div className="text-sm text-slate-500">
                      Contact: <span className="font-medium text-slate-800">{item.email}</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative group">
                <button 
                  onClick={() => handleDeleteTestimonial(t.id)}
                  className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden">
                    {t.avatar ? <img src={t.avatar} alt="" className="w-full h-full object-cover" /> : <User size={24} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={12} className="text-yellow-400 fill-current" />)}
                </div>
                <p className="text-slate-600 text-sm italic">"{t.content}"</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
