import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './ImageWithFallback';
import { ShoppingBag } from 'lucide-react';

const menuItems = [
  {
    id: 1,
    name: 'Rasmalai',
    category: 'Sweets',
    price: '₹150',
    image: 'https://images.unsplash.com/photo-1605197136124-2c4f1c1d0c5e?auto=format&fit=crop&q=80&w=600',
    popular: true,
  },
  {
    id: 2,
    name: 'Gulab Jamun',
    category: 'Sweets',
    price: '₹120',
    image: 'https://images.unsplash.com/photo-1596803244618-8dbee441d70b?auto=format&fit=crop&q=80&w=600',
    popular: true,
  },
  {
    id: 3,
    name: 'Kaju Katli',
    category: 'Sweets',
    price: '₹250',
    image: 'https://images.unsplash.com/photo-1633383718081-22ac93e3db65?auto=format&fit=crop&q=80&w=600',
    popular: false,
  },
  {
    id: 4,
    name: 'Paneer Puff',
    category: 'Snacks',
    price: '₹40',
    image: 'https://images.unsplash.com/photo-1626082896492-766af4eb6501?auto=format&fit=crop&q=80&w=600',
    popular: true,
  },
  {
    id: 5,
    name: 'Samosa',
    category: 'Snacks',
    price: '₹20',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600',
    popular: false,
  },
  {
    id: 6,
    name: 'Masala Chai',
    category: 'Beverages',
    price: '₹30',
    image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&q=80&w=600',
    popular: true,
  },
];

export function Menu() {
  return (
    <section id="menu" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-warm-dark mb-4">
            Our <span className="gradient-text">Menu</span>
          </h2>
          <div className="w-24 h-1 gradient-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-warm-brown/80 max-w-2xl mx-auto font-medium">
            Handcrafted with love, using the finest ingredients to bring you the authentic taste of tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-warm-cream rounded-2xl overflow-hidden shadow-md hover:shadow-2xl smooth-hover group border border-warm-gold/10"
            >
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {item.popular && (
                  <div className="absolute top-4 right-4 bg-warm-gold text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                    Popular
                  </div>
                )}
                
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-warm-dark text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  {item.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif font-bold text-warm-dark group-hover:text-warm-brown transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-xl font-bold text-warm-gold bg-warm-gold/10 px-3 py-1 rounded-lg">
                    {item.price}
                  </span>
                </div>
                
                <button className="w-full mt-2 bg-white border-2 border-warm-brown/20 text-warm-brown hover:bg-warm-brown hover:text-white hover:border-warm-brown py-3 rounded-xl font-medium flex items-center justify-center gap-2 smooth-hover">
                  <ShoppingBag size={18} />
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
