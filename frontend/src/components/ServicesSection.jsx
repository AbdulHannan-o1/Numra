import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Scissors, Crown, Sparkles, Palette, Droplets, Hand } from 'lucide-react';
import { services } from '@/data/mock';

const iconMap = {
  Sparkles: Sparkles,
  Crown: Crown,
  Scissors: Scissors,
  Palette: Palette,
  Droplets: Droplets,
  Hand: Hand,
};

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-salon-cream relative">
      {/* Decorative */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-salon-pink/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-salon-gold/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-white text-salon-gold text-sm font-medium rounded-full mb-4 shadow-sm">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-salon-dark mb-4">
            Premium Beauty Services
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">
            From stunning makeovers to rejuvenating treatments, we offer a complete range of beauty services
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Sparkles;
            return (
              <Card
                key={service.id}
                className="group bg-white border-0 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-salon-pink rounded-2xl flex items-center justify-center mb-6 group-hover:bg-salon-gold/10 transition-colors duration-300">
                    <IconComponent className="w-7 h-7 text-salon-gold" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-salon-dark mb-3">
                    {service.name}
                  </h3>
                  
                  <p className="text-salon-muted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <Button
                    variant="ghost"
                    className="p-0 h-auto text-salon-gold hover:text-salon-gold-dark hover:bg-transparent group/btn"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
