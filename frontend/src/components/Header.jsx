import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Phone } from 'lucide-react';
import { navLinks, salonInfo } from '@/data/mock';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <span className="text-2xl font-semibold text-salon-dark tracking-tight">
            Numra
          </span>
          <span className="text-sm text-salon-muted hidden sm:inline">
            Makeup Studio & Salon
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-salon-dark hover:text-salon-gold transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${salonInfo.phone}`}
            className="flex items-center gap-2 text-sm text-salon-muted hover:text-salon-gold transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden xl:inline">{salonInfo.phone}</span>
          </a>
          <Button className="bg-salon-gold hover:bg-salon-gold-dark text-white rounded-full px-6">
            Book Appointment
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="text-salon-dark">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 bg-white p-0">
            <div className="flex flex-col h-full">
              <div className="p-6 border-b border-salon-pink/30">
                <span className="text-xl font-semibold text-salon-dark">
                  Numra
                </span>
              </div>
              <nav className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium text-salon-dark hover:text-salon-gold py-2 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
              <div className="mt-auto p-6 border-t border-salon-pink/30">
                <Button className="w-full bg-salon-gold hover:bg-salon-gold-dark text-white rounded-full">
                  Book Appointment
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
