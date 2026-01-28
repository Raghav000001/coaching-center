'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What grades do you cover?',
      answer:
        'We provide coaching for students from UKG to Class 8. Each grade has age-appropriate curriculum and teaching methodology.',
    },
    {
      question: 'What is your teaching approach?',
      answer:
        'We focus on concept-based learning rather than rote memorization. Our approach emphasizes understanding fundamentals, critical thinking, and practical application of concepts.',
    },
    {
      question: 'What is the batch size?',
      answer:
        'We maintain small batch sizes (6-8 students per batch) to ensure personalized attention to each student. This helps us track individual progress and address specific learning needs.',
    },
    {
      question: 'Do you provide a demo class?',
      answer:
        'Yes! We offer a free demo class for all new students. This helps you and your child experience our teaching methodology before enrollment.',
    },
    {
      question: 'What are your fees?',
      answer:
        'Our fees vary by grade level, ranging from ₹4,000 to ₹8,000 per month. Please contact us for detailed fee structure and available payment options.',
    },
    {
      question: 'What subjects do you cover?',
      answer:
        'We cover English, Mathematics, Science, and Social Studies (for higher classes). The subjects offered vary by grade level.',
    },
    {
      question: 'Are there flexible batch timings?',
      answer:
        'Yes, we offer morning (6:00-8:00 AM), afternoon (2:00-4:00 PM), and evening (4:30-6:30 PM) batches. Parents can choose the timing that suits them best.',
    },
    {
      question: 'How do you track student progress?',
      answer:
        'We maintain regular progress records through periodic tests, assignments, and parent-teacher interactions. Detailed feedback is provided monthly to parents.',
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/60">
            Common questions from parents about AcademyHub
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-border rounded-lg overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-semibold text-foreground hover:bg-muted transition-colors flex items-center justify-between"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-primary transition-transform ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-6 py-4 border-t border-border bg-card text-foreground/70">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      </div>
    </section>
  );
}
