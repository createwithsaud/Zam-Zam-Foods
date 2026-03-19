import React from 'react';

export function Footer() {
  return (
    <footer className="bg-warm-dark text-warm-cream py-12 border-t-4 border-warm-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          <div>
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-white font-serif font-bold text-xl shadow-md">
                Z
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl leading-none text-white">
                  Zam Zam Foods
                </span>
                <span className="text-xs font-medium text-warm-gold mt-1">
                  జామ్ జామ్ ఫూడ్స్
                </span>
              </div>
            </div>
            <p className="text-warm-cream/60 text-sm max-w-xs mx-auto md:mx-0">
              Delicious Sweets & Snacks for Every Occasion. Serving the best of Hyderabad.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start space-y-2">
            <h4 className="font-bold text-warm-gold mb-2 uppercase tracking-wider text-sm">Quick Links</h4>
            <a href="#home" className="text-warm-cream/80 hover:text-warm-gold transition-colors text-sm">Home</a>
            <a href="#menu" className="text-warm-cream/80 hover:text-warm-gold transition-colors text-sm">Menu</a>
            <a href="#gallery" className="text-warm-cream/80 hover:text-warm-gold transition-colors text-sm">Gallery</a>
            <a href="#contact" className="text-warm-cream/80 hover:text-warm-gold transition-colors text-sm">Contact</a>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <h4 className="font-bold text-warm-gold mb-4 uppercase tracking-wider text-sm">Order Now</h4>
            <a href="tel:09100006223" className="text-2xl font-bold text-white hover:text-warm-gold transition-colors mb-2">
              091000 06223
            </a>
            <p className="text-warm-cream/60 text-sm">Dine-in & Delivery Available</p>
          </div>
          
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-warm-cream/40 text-sm">
            &copy; {new Date().getFullYear()} Zam Zam Foods. All rights reserved.
          </p>
          <p className="text-warm-cream/40 text-sm">
            Designed with ❤️ for Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}
