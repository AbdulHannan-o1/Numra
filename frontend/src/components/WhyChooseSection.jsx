import React from 'react';
import { Award, Star, ShieldCheck } from 'lucide-react';
import { whyChooseUs } from '@/data/mock';

const iconMap = {
  Award: Award,
  Star: Star,
  ShieldCheck: ShieldCheck,
};

export const WhyChooseSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-salon-gold/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-salon-pink/30 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-salon-pink text-salon-gold text-sm font-medium rounded-full mb-4">
            Why Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-salon-dark mb-4">
            Why Choose Numra
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">
            Experience the difference with our commitment to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Award;
            return (
              <div
                key={item.id}
                className="group text-center p-8 rounded-3xl bg-salon-cream hover:bg-white hover:shadow-xl transition-all duration-300"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-salon-gold/10 rounded-2xl flex items-center justify-center group-hover:bg-salon-gold group-hover:scale-110 transition-all duration-300">
                  <IconComponent className="w-10 h-10 text-salon-gold group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-xl font-semibold text-salon-dark mb-3">
                  {item.title}
                </h3>
                
                <p className="text-salon-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
