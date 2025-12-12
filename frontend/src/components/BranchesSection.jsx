import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import { branches } from '@/data/mock';

export const BranchesSection = () => {
  return (
    <section id="locations" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-salon-pink/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-salon-pink text-salon-gold text-sm font-medium rounded-full mb-4">
            Our Locations
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-salon-dark mb-4">
            Visit Us Today
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">
            We have convenient locations across Lahore and Karachi to serve you better
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {branches.map((branch, index) => (
            <Card
              key={branch.id}
              className="group bg-salon-cream border-0 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Map Placeholder */}
              <div className="h-48 bg-gradient-to-br from-salon-pink to-salon-beige relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-salon-gold mx-auto mb-2" />
                    <span className="text-sm text-salon-muted">Map View</span>
                  </div>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 w-20 h-20 border-2 border-salon-gold rounded-full" />
                  <div className="absolute bottom-8 right-8 w-16 h-16 border-2 border-salon-gold rounded-full" />
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-salon-dark mb-4">
                  {branch.name}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-salon-gold mt-1 flex-shrink-0" />
                    <p className="text-sm text-salon-muted">{branch.address}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-salon-gold flex-shrink-0" />
                    <p className="text-sm text-salon-muted">{branch.hours}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-salon-gold flex-shrink-0" />
                    <a
                      href={`tel:${branch.phone}`}
                      className="text-sm text-salon-dark hover:text-salon-gold transition-colors"
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full rounded-xl border-salon-gold/30 text-salon-gold hover:bg-salon-gold hover:text-white hover:border-salon-gold transition-all"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
