import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function IdeaHub() {
  const [idea, setIdea] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, email })
      });
      if (res.ok) {
        toast.success('Thank you! Your idea has been shared with our team.');
        setIdea('');
        setEmail('');
      }
    } catch (err) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="idea-hub" className="py-24 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-blue rounded-[3.5rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-t9-blue to-primary" />
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-8">
            <Sparkles size={14} /> Idea Hub & Newsletter
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Innovate With Us</h2>
          <p className="text-slate-500 mb-12 text-lg max-w-2xl mx-auto font-medium">
            Share your next big idea or subscribe to our newsletter for the latest digital trends and agency updates.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
            <div className="relative group">
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Share your idea, project concept, or feedback..."
                required
                className="w-full px-8 py-6 rounded-3xl border border-slate-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all h-44 resize-none text-lg bg-white/50 backdrop-blur-sm shadow-sm group-hover:border-primary/30"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-grow relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  required
                  className="w-full px-8 py-5 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all bg-white/50 backdrop-blur-sm shadow-sm group-hover:border-primary/30"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-white px-12 py-5 rounded-2xl font-extrabold hover:bg-primary-dark transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-3 disabled:opacity-50 group"
              >
                {isSubmitting ? 'Sending...' : 'Submit Now'}
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-4">
              By submitting, you agree to receive occasional updates from Bismahsoft LTD.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
