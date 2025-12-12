import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';
import { salonInfo } from '@/data/mock';

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-salon-pink via-white to-salon-beige" />
      
      {/* Decorative Elements */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-salon-pink/40 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-salon-beige/50 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="max-w-xl animate-fade-in">
            <span className="inline-block px-4 py-2 bg-salon-gold/10 text-salon-gold text-sm font-medium rounded-full mb-6">
              Premium Beauty Services
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-salon-dark leading-tight mb-6">
              Book Your Appointment at{' '}
              <span className="text-salon-gold">Numra</span> Makeup Studio & Salon
            </h1>
            
            <p className="text-lg text-salon-muted mb-8 leading-relaxed">
              {salonInfo.tagline} — across {salonInfo.locations}.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-salon-gold hover:bg-salon-gold-dark text-white rounded-full px-8 py-6 text-base font-medium shadow-lg shadow-salon-gold/25 hover:shadow-xl hover:shadow-salon-gold/30 transition-all duration-300"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 py-6 text-base font-medium border-salon-dark/20 text-salon-dark hover:bg-salon-pink/50 hover:border-salon-gold transition-all duration-300"
              >
                View Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            
            {/* Trust Badge */}
            <div className="flex items-center gap-4 mt-10 pt-8 border-t border-salon-dark/10">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-salon-beige border-2 border-white"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-salon-gold">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-salon-muted">
                  <span className="font-semibold text-salon-dark">{salonInfo.rating}</span> rating from{' '}
                  <span className="font-semibold text-salon-dark">{salonInfo.totalReviews.toLocaleString()}</span> reviews
                </p>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=750&fit=crop"
                alt="Professional makeup artist styling client"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-salon-dark/20 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -left-8 bottom-20 bg-white rounded-2xl p-5 shadow-xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-salon-gold/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-salon-gold" />
                </div>
                <div>
                  <p className="text-sm font-medium text-salon-dark">Easy Booking</p>
                  <p className="text-xs text-salon-muted">Available 7 days a week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
