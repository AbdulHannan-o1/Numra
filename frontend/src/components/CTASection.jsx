import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, MessageCircle } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-salon-dark via-salon-dark to-salon-dark/90" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-salon-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-salon-pink/10 rounded-full blur-3xl" />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-40 h-40 border border-white rounded-full" />
        <div className="absolute top-40 right-40 w-24 h-24 border border-white rounded-full" />
        <div className="absolute bottom-20 left-1/3 w-32 h-32 border border-white rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-2 bg-salon-gold/20 text-salon-gold text-sm font-medium rounded-full mb-6">
            Book Today
          </span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
            Ready to Book Your Appointment?
          </h2>
          
          <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
            Transform your look with our expert stylists. Book now and experience the Numra difference.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="bg-salon-gold hover:bg-salon-gold-dark text-white rounded-full px-10 py-6 text-base font-medium shadow-xl shadow-salon-gold/30 hover:shadow-2xl hover:shadow-salon-gold/40 transition-all duration-300 hover:-translate-y-1"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Now
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-10 py-6 text-base font-medium border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Chat
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
