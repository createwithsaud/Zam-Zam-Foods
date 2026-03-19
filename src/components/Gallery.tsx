import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './ImageWithFallback';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1589116816422-140c4b69042f?auto=format&fit=crop&q=80&w=800',
    alt: 'Assorted Indian Sweets',
    colSpan: 'col-span-1 md:col-span-2',
    rowSpan: 'row-span-2',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    alt: 'Restaurant Ambience',
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800',
    alt: 'Fresh Samosas',
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=800',
    alt: 'Cozy Seating Area',
    colSpan: 'col-span-1',
    rowSpan: 'row-span-2',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&q=80&w=800',
    alt: 'Masala Chai',
    colSpan: 'col-span-1 md:col-span-2',
    rowSpan: 'row-span-1',
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-warm-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-warm-dark mb-4">
            Our <span className="gradient-text">Gallery</span>
          </h2>
          <div className="w-24 h-1 gradient-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-warm-brown/80 max-w-2xl mx-auto font-medium">
            A glimpse into our world of sweet delights and warm hospitality.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl overflow-hidden shadow-lg group ${image.colSpan} ${image.rowSpan}`}
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-warm-dark/80 via-warm-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-serif font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {image.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
