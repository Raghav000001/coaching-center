'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function ProgramsPreview() {
  const programs = [
    {
      grade: 'UKG - Class 2',
      color: 'bg-accent',
      subjects: ['English', 'Math', 'Fundamentals'],
      focus: 'Building strong foundations in language & numbers',
    },
    {
      grade: 'Class 3 - 5',
      color: 'bg-secondary',
      subjects: ['English', 'Math', 'Science'],
      focus: 'Concept clarity & critical thinking skills',
    },
    {
      grade: 'Class 6 - 8',
      color: 'bg-primary',
      subjects: ['English', 'Math', 'Science', 'Social Studies'],
      focus: 'Advanced concepts & exam preparation',
    },
  ];

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Programs for Every Grade
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Structured courses designed for your child's academic stage. From fundamentals to advanced concepts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {programs.map((program, idx) => (
            <div
              key={idx}
              className={`${program.color} text-white rounded-2xl p-8 flex flex-col justify-between min-h-80`}
            >
              <div>
                <h3 className="text-2xl font-bold mb-4">{program.grade}</h3>
                <p className="text-sm text-white/90 mb-6 leading-relaxed">{program.focus}</p>
                <div className="space-y-2">
                  <p className="text-xs font-semibold opacity-75">Subjects Covered:</p>
                  <div className="flex flex-wrap gap-2">
                    {program.subjects.map((subject, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            Explore All Programs
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
