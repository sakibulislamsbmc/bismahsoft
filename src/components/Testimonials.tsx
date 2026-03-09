import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Send, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { cn } from '../lib/utils';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    role: '',
    content: '',
    rating: 5
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    const res = await fetch('/api/testimonials');
    const data = await res.json();
    setTestimonials(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview)
      });
      if (res.ok) {
        toast.success('Thank you for your review!');
        setNewReview({ name: '', role: '', content: '', rating: 5 });
        setShowForm(false);
        fetchTestimonials();
      }
    } catch (err) {
      toast.error('Failed to submit review');
    }
  };

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Client Testimonials</h2>
            <p className="text-slate-500 font-medium">Real stories from real clients who trust Bismahsoft LTD.</p>
          </motion.div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
          >
            {showForm ? 'Cancel' : 'Leave a Review'}
          </button>
        </div>

        {showForm && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-16 glass p-8 rounded-[2rem] max-w-2xl mx-auto"
          >
            <h3 className="text-xl font-bold mb-6">Share Your Experience</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={newReview.name}
                  onChange={e => setNewReview({...newReview, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
                <input 
                  type="text" 
                  placeholder="Your Role / Company" 
                  value={newReview.role}
                  onChange={e => setNewReview({...newReview, role: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>
              <textarea 
                placeholder="Your Review" 
                value={newReview.content}
                onChange={e => setNewReview({...newReview, content: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary/20 h-32 resize-none"
                required
              />
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-slate-500">Rating:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <button 
                      key={i} 
                      type="button"
                      onClick={() => setNewReview({...newReview, rating: i})}
                      className={cn("transition-colors", i <= newReview.rating ? "text-yellow-400" : "text-slate-200")}
                    >
                      <Star size={20} fill="currentColor" />
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-dark transition-all flex items-center justify-center gap-2">
                Submit Review <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl relative group hover:shadow-xl transition-all duration-500"
            >
              <Quote className="absolute top-6 right-8 text-primary/10 w-12 h-12 group-hover:scale-110 transition-transform" />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="text-yellow-400 fill-current" />)}
              </div>
              <p className="text-slate-600 mb-8 leading-relaxed italic font-medium">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden">
                  {t.avatar ? <img src={t.avatar} alt="" className="w-full h-full object-cover" /> : <User size={24} />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
