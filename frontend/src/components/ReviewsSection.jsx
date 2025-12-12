import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { reviews, salonInfo } from '@/data/mock';

export const ReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleReviews = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + 1 >= reviews.length - visibleReviews + 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? reviews.length - visibleReviews : prev - 1
    );
  };

  const renderStars = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'fill-salon-gold text-salon-gold' : 'text-gray-200'
          }`}
        />
      ));
  };

  return (
    <section id="reviews" className="py-24 bg-salon-cream relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-salon-pink/40 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-salon-gold/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-white text-salon-gold text-sm font-medium rounded-full mb-4 shadow-sm">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-salon-dark mb-4">
            What Our Clients Say
          </h2>
          
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-lg">
            <div className="flex gap-1">{renderStars(5)}</div>
            <span className="text-salon-dark font-semibold">{salonInfo.rating}</span>
            <span className="text-salon-muted text-sm">
              Rating — {salonInfo.totalReviews.toLocaleString()} Google Reviews
            </span>
          </div>
        </div>

        {/* Reviews Slider */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out gap-6"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleReviews)}%)` }}
            >
              {reviews.map((review) => (
                <Card
                  key={review.id}
                  className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white border-0 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <Quote className="w-8 h-8 text-salon-gold/20 mb-4" />
                    
                    <div className="flex gap-1 mb-4">{renderStars(review.rating)}</div>
                    
                    <p className="text-salon-dark text-sm leading-relaxed mb-6">
                      "{review.text}"
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-salon-dark text-sm">
                          {review.name}
                        </p>
                        <p className="text-xs text-salon-muted">{review.date}</p>
                      </div>
                      <img
                        src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                        alt="Google"
                        className="h-4 opacity-60"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-10">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full w-12 h-12 border-salon-gold/30 text-salon-gold hover:bg-salon-gold hover:text-white hover:border-salon-gold transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full w-12 h-12 border-salon-gold/30 text-salon-gold hover:bg-salon-gold hover:text-white hover:border-salon-gold transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
