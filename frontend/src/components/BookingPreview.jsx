import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CalendarCheck, MapPin, Sparkles, User } from 'lucide-react';
import { branches, services, stylists } from '@/data/mock';

export const BookingPreview = () => {
  const [date, setDate] = useState(new Date());
  const [branch, setBranch] = useState('');
  const [service, setService] = useState('');
  const [stylist, setStylist] = useState('');

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-salon-pink via-salon-gold/20 to-salon-pink" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-salon-pink text-salon-gold text-sm font-medium rounded-full mb-4">
            Quick Booking
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-salon-dark mb-4">
            Book Your Appointment
          </h2>
          <p className="text-salon-muted max-w-xl mx-auto">
            Select your preferred branch, service, and stylist to check availability
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-salon-cream rounded-3xl p-8 shadow-lg border border-salon-pink/30">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left - Selectors */}
            <div className="space-y-6">
              {/* Branch Select */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-salon-dark">
                  <MapPin className="w-4 h-4 text-salon-gold" />
                  Select Branch
                </label>
                <Select value={branch} onValueChange={setBranch}>
                  <SelectTrigger className="w-full h-12 rounded-xl bg-white border-salon-pink/50 focus:border-salon-gold focus:ring-salon-gold/20">
                    <SelectValue placeholder="Choose a location" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {branches.map((b) => (
                      <SelectItem key={b.id} value={b.name}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Service Select */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-salon-dark">
                  <Sparkles className="w-4 h-4 text-salon-gold" />
                  Select Service
                </label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger className="w-full h-12 rounded-xl bg-white border-salon-pink/50 focus:border-salon-gold focus:ring-salon-gold/20">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {services.map((s) => (
                      <SelectItem key={s.id} value={s.name}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Stylist Select */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-salon-dark">
                  <User className="w-4 h-4 text-salon-gold" />
                  Select Stylist
                </label>
                <Select value={stylist} onValueChange={setStylist}>
                  <SelectTrigger className="w-full h-12 rounded-xl bg-white border-salon-pink/50 focus:border-salon-gold focus:ring-salon-gold/20">
                    <SelectValue placeholder="Choose a stylist" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {stylists.map((s) => (
                      <SelectItem key={s.id} value={s.name}>
                        {s.name} — {s.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                size="lg"
                className="w-full bg-salon-gold hover:bg-salon-gold-dark text-white rounded-xl h-12 font-medium shadow-lg shadow-salon-gold/20 hover:shadow-xl transition-all duration-300"
              >
                <CalendarCheck className="w-5 h-5 mr-2" />
                Check Availability
              </Button>
            </div>

            {/* Right - Calendar */}
            <div className="flex items-center justify-center">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-salon-pink/30">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-xl"
                  classNames={{
                    day_selected: "bg-salon-gold text-white hover:bg-salon-gold-dark",
                    day_today: "bg-salon-pink text-salon-dark",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
