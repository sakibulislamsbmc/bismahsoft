import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import Hero from '../components/Hero';
import BrandLoop from '../components/BrandLoop';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Collaboration from '../components/Collaboration';
import IdeaHub from '../components/IdeaHub';
import Footer from '../components/Footer';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <BrandLoop />
        <Projects />
        <Testimonials />
        <Pricing />
        <Collaboration />
        <IdeaHub />
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
