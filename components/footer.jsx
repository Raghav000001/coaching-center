'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-foreground font-bold">AH</span>
              </div>
              <span className="font-bold text-lg">AcademyHub</span>
            </div>
            <p className="text-background/80 text-sm">
              Building academic confidence in young learners since 2014.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/programs" className="hover:text-accent transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-accent transition-colors">
                  Faculty
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-accent transition-colors">
                  Admissions
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">Programs</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-accent transition-colors cursor-pointer">UKG - Class 2</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Class 3 - 5</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Class 6 - 8</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Entrance Prep</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin size={18} className="flex-shrink-0 text-accent" />
                <span>123 Education Plaza, City Center</span>
              </li>
              <li className="flex gap-2">
                <Phone size={18} className="flex-shrink-0 text-accent" />
                <a href="tel:+919876543210" className="hover:text-accent transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-2">
                <Mail size={18} className="flex-shrink-0 text-accent" />
                <a href="mailto:info@academyhub.local" className="hover:text-accent transition-colors">
                  info@academyhub.local
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-background/70">
            <p>&copy; 2024 AcademyHub. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="tel:+919876543210" className="hover:text-accent transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
