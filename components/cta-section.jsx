'use client';

import Link from 'next/link';
import { MessageCircle, Phone, ArrowRight } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="py-12 md:py-24 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Ready to Transform Your Child's Academic Journey?
          </h2>

          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Get started with a free consultation. Our counselors are ready to understand your child's unique learning needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-primary-foreground transition-colors"
            >
              Request Free Demo Class
              <ArrowRight size={20} />
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>

          <div className="pt-6 border-t border-primary-foreground/30">
            <p className="text-sm text-primary-foreground/80">Or call us at</p>
            <a
              href="tel:+919876543210"
              className="text-2xl font-bold text-white hover:text-primary-foreground transition-colors"
            >
              +91 9215036736
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
