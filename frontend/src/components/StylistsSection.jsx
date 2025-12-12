import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { stylists } from '@/data/mock';

export const StylistsSection = () => {
  return (
    <section id="stylists" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-salon-pink/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-salon-pink text-salon-gold text-sm font-medium rounded-full mb-4">
            Our Team
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-salon-dark mb-4">
            Featured Stylists
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">
            Meet our talented team of beauty professionals ready to serve you
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stylists.map((stylist, index) => (
            <Card
              key={stylist.id}
              className="group bg-salon-cream border-0 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <div className="relative mb-5">
                    <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <img
                        src={stylist.image}
                        alt={stylist.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    {stylist.available && (
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
                        <Badge className="bg-green-500 text-white text-xs px-3 py-1 rounded-full shadow-sm">
                          Available
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <h3 className="text-lg font-semibold text-salon-dark mb-1">
                    {stylist.name}
                  </h3>
                  <p className="text-sm text-salon-gold font-medium mb-2">
                    {stylist.specialty}
                  </p>
                  <p className="text-xs text-salon-muted">
                    {stylist.branch}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
