import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Star } from 'lucide-react';

export const metadata = {
  title: 'Testimonials - AcademyHub Coaching Center',
  description: 'Real stories from parents and students. Success stories and improvements at AcademyHub.',
};

const testimonials = [
  {
    name: 'Mrs. Priya Sharma',
    child: 'Arjun - Class 5',
    subject: 'Mathematics',
    improvement: 'From 58% to 92%',
    duration: '8 months',
    text: 'Arjun was struggling with math and had completely lost confidence. The faculty here identified his weak areas and worked on fundamentals. Now he actually enjoys math classes! The improvement is visible in his school exams too.',
    rating: 5,
  },
  {
    name: 'Mr. Rajesh Kumar',
    child: 'Diya - Class 7',
    subject: 'All Subjects',
    improvement: 'School rank improved',
    duration: '1 year',
    text: 'My daughter enrolled for overall academic support. The personalized approach has been game-changing. She went from struggling to being one of the top performers in her class. Highly satisfied with AcademyHub!',
    rating: 5,
  },
  {
    name: 'Mrs. Sunita Patel',
    child: 'Rohan - Class 3',
    subject: 'English',
    improvement: 'Gained confidence',
    duration: '6 months',
    text: 'Rohan was very shy and lacked confidence in speaking English. The teachers here have made learning so fun and engaging. He now participates actively in class discussions.',
    rating: 5,
  },
  {
    name: 'Mr. Vikram Singh',
    child: 'Ananya - Class 6',
    subject: 'Science',
    improvement: 'From 65% to 88%',
    duration: '10 months',
    text: 'Science concepts were too theoretical for Ananya. With practical experiments and real-world connections, she finally understands the "why" behind concepts. Amazing teaching methodology!',
    rating: 5,
  },
  {
    name: 'Mrs. Anjali Desai',
    child: 'Aditya - Class 4',
    subject: 'Overall Development',
    improvement: 'All-round growth',
    duration: '1 year',
    text: 'Beyond academics, AcademyHub has helped my son develop better study habits and critical thinking. The small batch size ensures every child gets proper attention. Best investment for education!',
    rating: 5,
  },
  {
    name: 'Mr. Ashok Verma',
    child: 'Shreya - Class 8',
    subject: 'Mathematics',
    improvement: 'From 72% to 96%',
    duration: '1.5 years',
    text: 'Shreya was always average in math. The systematic approach and regular tests at AcademyHub have built her confidence. She now tackles complex problems without fear!',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <main>
      <Header />

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Parent & Student Stories
            </h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Real results from real families. These are the success stories that motivate us daily.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating)
                    .fill(0)
                    .map((_, i) => (
                      <Star key={i} size={18} className="fill-accent text-accent" />
                    ))}
                </div>

                <p className="text-foreground/70 italic mb-6 leading-relaxed">{testimonial.text}</p>

                <div className="border-t border-border pt-6 space-y-4">
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-foreground/60">Parent of {testimonial.child}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-foreground/60">Subject</p>
                      <p className="font-semibold text-sm text-foreground">{testimonial.subject}</p>
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60">Improvement</p>
                      <p className="font-semibold text-sm text-primary">{testimonial.improvement}</p>
                    </div>
                    <div>
                      <p className="text-xs text-foreground/60">Duration</p>
                      <p className="font-semibold text-sm text-foreground">{testimonial.duration}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary text-primary-foreground rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Create Your Success Story?</h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Join hundreds of families who have experienced measurable academic improvement.
            </p>
            <a
              href="/admissions"
              className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-bold hover:bg-primary-foreground transition-colors"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
