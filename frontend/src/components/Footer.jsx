import React from 'react';
import { salonInfo, navLinks, branches } from '@/data/mock';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-salon-dark text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <span className="text-2xl font-semibold">Numra</span>
              <p className="text-sm text-white/50 mt-1">Makeup Studio & Salon</p>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Premium beauty services across Lahore and Karachi. Professional makeup, hairstyling, and treatments.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-salon-gold transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-salon-gold transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-salon-gold transition-colors duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-salon-gold text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branch Timings */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Branch Timings</h4>
            <ul className="space-y-4">
              {branches.map((branch) => (
                <li key={branch.id} className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-salon-gold mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium">{branch.name}</p>
                    <p className="text-white/50 text-xs">{branch.hours}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-salon-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm">{salonInfo.phone}</p>
                  <p className="text-white/50 text-xs">Call or WhatsApp</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-salon-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm">{salonInfo.email}</p>
                  <p className="text-white/50 text-xs">Email us anytime</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-salon-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm">DHA, Johar Town, Karachi</p>
                  <p className="text-white/50 text-xs">Multiple locations</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Numra Makeup Studio & Salon. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/50 hover:text-salon-gold text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/50 hover:text-salon-gold text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
