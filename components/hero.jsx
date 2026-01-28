'use client';

import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium">
                ✨ Smart Learning for Your Child
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Build Strong Fundamentals for Academic Success
            </h1>

            <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
              Expert coaching for UKG to 8th class students. Personalized learning, experienced faculty, and proven results. Your child's academic confidence starts here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Start Admission Enquiry
                <ArrowRight size={20} />
              </Link>
              <a
                href="https://wa.me/9215036736"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors"
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </a>
            </div>

            <div className="flex gap-8 pt-4 flex-wrap">
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-bold text-primary">500+</span>
                <span className="text-sm text-foreground/60">Students Coached</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-bold text-primary">10+</span>
                <span className="text-sm text-foreground/60">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-bold text-primary">95%</span>
                <span className="text-sm text-foreground/60">Success Rate</span>
              </div>
            </div>
          </div>

          <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl overflow-hidden flex items-center justify-center">
            <div className='h-full w-full'>
               <img src="hero.webp" alt="" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />               
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
