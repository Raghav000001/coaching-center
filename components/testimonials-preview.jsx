'use client';

import { Star } from 'lucide-react';

export function TestimonialsPreview() {
  const testimonials = [
    {
      name: 'Mrs. Priya Sharma',
      child: 'Arjun (Class 5)',
      text: 'My son\'s math performance improved dramatically. The teachers here understand how kids learn. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Mr. Rajesh Kumar',
      child: 'Diya (Class 7)',
      text: 'Best coaching center in the city. Personalized attention, good faculty, and affordable fees. Diya loves coming here.',
      rating: 5,
    },
    {
      name: 'Mrs. Sunita Patel',
      child: 'Rohan (Class 3)',
      text: 'Great environment for learning. My child has gained confidence in studies. The fundamentals are taught so well here.',
      rating: 5,
    },
  ];

  return (
    <section className="py-12 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            What Parents Say
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Real stories from parents who trust us with their child's education.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} size={18} className="fill-accent text-accent" />
                  ))}
              </div>

              <p className="text-foreground/70 mb-6 italic">{testimonial.text}</p>

              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-foreground/60">Parent of {testimonial.child}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
