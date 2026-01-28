'use client';

import { Users, BookOpen, Target, Award, Clock, MapPin } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Qualified teachers with 10+ years of experience in teaching young learners.',
    },
    {
      icon: BookOpen,
      title: 'Fundamental Focus',
      description: 'We strengthen fundamentals first. Concept clarity over rote learning.',
    },
    {
      icon: Target,
      title: 'Personalized Approach',
      description: 'Individual attention & customized learning plans for each student.',
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: '95% of students show significant improvement in academic performance.',
    },
    {
      icon: Clock,
      title: 'Flexible Batches',
      description: 'Multiple batch timings. Morning, afternoon, and evening classes available.',
    },
    {
      icon: MapPin,
      title: 'Local Presence',
      description: 'Conveniently located in your neighborhood. Quality coaching nearby.',
    },
  ];

  return (
    <section className="py-12 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Why Choose AcademyHub?
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            More than just a coaching center. We're committed to building academic confidence in every student.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{reason.title}</h3>
                <p className="text-foreground/60">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
