import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-warm-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-warm-dark mb-4">
            Visit <span className="gradient-text">Us</span>
          </h2>
          <div className="w-24 h-1 gradient-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-warm-brown/80 max-w-2xl mx-auto font-medium">
            We'd love to serve you. Come experience the taste of tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-warm-gold/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-warm-gold/5 rounded-bl-full -z-0"></div>
            
            <h3 className="text-3xl font-serif font-bold text-warm-dark mb-8 relative z-10">
              Contact Information
            </h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-warm-gold/10 flex items-center justify-center text-warm-gold group-hover:bg-warm-gold group-hover:text-white transition-colors duration-300 shadow-sm">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-warm-dark mb-2">Address</h4>
                  <p className="text-warm-brown/80 leading-relaxed">
                    Azeem's Arcade, Airport Road,<br />
                    Shaheen Nagar, Hyderabad
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-warm-gold/10 flex items-center justify-center text-warm-gold group-hover:bg-warm-gold group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-warm-dark mb-2">Phone</h4>
                  <a href="tel:09100006223" className="text-warm-brown/80 hover:text-warm-gold transition-colors text-lg font-medium">
                    091000 06223
                  </a>
                  <p className="text-sm text-warm-brown/60 mt-1">Dine-in & Delivery Available</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-warm-gold/10 flex items-center justify-center text-warm-gold group-hover:bg-warm-gold group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-warm-dark mb-2">Hours</h4>
                  <p className="text-warm-brown/80 text-lg">
                    Open Daily
                  </p>
                  <p className="text-warm-brown/80 font-medium mt-1">
                    Closes at 11:00 PM
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-warm-brown/10">
              <a href="tel:09100006223" className="w-full gradient-bg text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:shadow-xl hover:-translate-y-1 smooth-hover">
                <Phone size={24} />
                Call to Order
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-full min-h-[500px] rounded-3xl overflow-hidden shadow-xl border-4 border-white relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3809.074749629199!2d78.4878!3d17.3144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba2f4b4b4b4b4%3A0x4b4b4b4b4b4b4b4b!2sShaheen%20Nagar%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zam Zam Foods Location"
              className="absolute inset-0 grayscale-[20%] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
