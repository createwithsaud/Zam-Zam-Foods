import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Rahul Sharma',
    text: 'The Rasmalai here is absolutely divine! Best in Shaheen Nagar. The ambience is also very welcoming.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Reddy',
    text: 'Love their Paneer Puffs and Masala Chai. Perfect spot for evening snacks. Highly recommended!',
    rating: 4,
  },
  {
    id: 3,
    name: 'Mohammed Ali',
    text: 'Authentic taste and great quality. The Gulab Jamun melts in your mouth. Will definitely visit again.',
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%235c3a21\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="flex -space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={28} className={star <= 4 ? "fill-warm-gold text-warm-gold" : "fill-warm-gold/30 text-warm-gold/30"} />
              ))}
            </div>
            <span className="text-3xl font-bold text-warm-dark ml-2">3.9</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-warm-dark mb-4">
            Customer <span className="gradient-text">Reviews</span>
          </h2>
          <div className="w-24 h-1 gradient-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-warm-brown/80 max-w-2xl mx-auto font-medium">
            Based on 39 authentic reviews from our beloved customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-warm-cream p-8 rounded-3xl shadow-lg border border-warm-gold/10 relative group hover:-translate-y-2 smooth-hover"
            >
              <Quote className="absolute top-6 right-6 text-warm-gold/20 w-12 h-12 group-hover:text-warm-gold/40 transition-colors duration-300" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    className={i < review.rating ? "fill-warm-gold text-warm-gold" : "fill-gray-300 text-gray-300"} 
                  />
                ))}
              </div>
              
              <p className="text-warm-dark/80 italic mb-8 relative z-10 leading-relaxed">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-warm-brown/10 pt-6 mt-auto">
                <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-warm-dark">{review.name}</h4>
                  <p className="text-sm text-warm-brown/60">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
