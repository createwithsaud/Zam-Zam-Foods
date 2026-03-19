import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './ImageWithFallback';
import { ArrowRight, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-warm-cream">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%235c3a21\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-gold/10 text-warm-brown font-medium text-sm mb-6 border border-warm-gold/20 shadow-sm">
              <Star size={16} className="fill-warm-gold text-warm-gold" />
              <span>3.9 Rating (39 Reviews)</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-warm-dark leading-tight mb-6">
              Delicious Sweets & Snacks for <span className="gradient-text">Every Occasion</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-warm-brown/80 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium">
              Experience the authentic taste of Hyderabad at Zam Zam Foods (జామ్ జామ్ ఫూడ్స్). Freshly prepared daily for your delight.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#menu" className="gradient-bg text-white px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:shadow-xl hover:scale-105 smooth-hover">
                Explore Menu
                <ArrowRight size={20} />
              </a>
              <a href="tel:09100006223" className="bg-white text-warm-brown border-2 border-warm-brown/20 px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:bg-warm-brown/5 smooth-hover">
                Call 091000 06223
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-warm-gold/30 to-warm-brown/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-warm-gold/40 animate-[spin_60s_linear_infinite]"></div>
              
              <div className="relative h-full w-full rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1589116816422-140c4b69042f?auto=format&fit=crop&q=80&w=800" 
                  alt="Delicious Indian Sweets Assortment"
                  className="w-full h-full object-cover hover:scale-110 smooth-hover duration-700"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-10 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-warm-gold/10 flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-12 h-12 rounded-full gradient-gold flex items-center justify-center text-white font-bold text-xl">
                  100%
                </div>
                <div>
                  <p className="text-sm font-bold text-warm-dark">Pure & Fresh</p>
                  <p className="text-xs text-warm-brown">Made Daily</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
