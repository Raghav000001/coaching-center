import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BookOpen, Users, Target, Award, Clock } from 'lucide-react';

export const metadata = {
  title: 'Programs - AcademyHub Coaching Center',
  description: 'Structured courses for UKG to 8th class. Math, English, Science coaching with personalized approach.',
};

const programs = [
  {
    level: 'UKG - Class 2',
    color: 'bg-accent',
    description: 'Building Strong Foundations',
    focus: 'This is the critical foundation stage. We focus on:',
    subjects: [
      { name: 'English', details: 'Phonics, reading, basic writing, vocabulary building' },
      { name: 'Math', details: 'Number concepts, counting, basic operations, problem-solving' },
      { name: 'General Knowledge', details: 'Environmental awareness, basic science concepts' },
    ],
    approach:
      'Play-based learning mixed with structured activities. Building confidence is key at this stage.',
    fees: '₹4,000 - ₹6,000/month',
  },
  {
    level: 'Class 3 - 5',
    color: 'bg-secondary',
    description: 'Concept Clarity & Critical Thinking',
    focus: 'Students develop independent thinking. We emphasize:',
    subjects: [
      { name: 'English', details: 'Grammar, comprehension, creative writing, communication' },
      { name: 'Math', details: 'Multiplication, division, fractions, geometry basics' },
      { name: 'Science', details: 'Living organisms, matter, energy, basic experiments' },
    ],
    approach:
      'Interactive learning with experiments and projects. We make concepts relatable and fun.',
    fees: '₹5,000 - ₹7,000/month',
  },
  {
    level: 'Class 6 - 8',
    color: 'bg-primary',
    description: 'Advanced Concepts & Exam Ready',
    focus: 'Building expertise for competitive performance. Includes:',
    subjects: [
      { name: 'English', details: 'Literature, grammar, essays, public speaking' },
      { name: 'Math', details: 'Algebra, geometry, data interpretation, problem-solving' },
      { name: 'Science', details: 'Physics, chemistry, biology with practical knowledge' },
      { name: 'Social Studies', details: 'History, geography, civics, current affairs' },
    ],
    approach:
      'Exam-focused but concept-based. Regular practice tests and personalized feedback.',
    fees: '₹6,000 - ₹8,000/month',
  },
];

export default function Programs() {
  return (
    <main>
      <Header />

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Our Programs
            </h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Tailored coaching for every learning stage. From fundamentals to advanced concepts.
            </p>
          </div>

          <div className="space-y-12">
            {programs.map((program, idx) => (
              <div key={idx} className="border border-border rounded-2xl overflow-hidden">
                <div className={`${program.color} text-white p-8 md:p-12`}>
                  <h2 className="text-3xl md:text-4xl font-bold mb-2">{program.level}</h2>
                  <p className="text-lg text-white/90">{program.description}</p>
                </div>

                <div className="p-8 md:p-12 bg-card space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-bold text-lg text-foreground mb-4">{program.focus}</h3>
                      <ul className="space-y-3">
                        {program.subjects.map((subject, i) => (
                          <li key={i} className="border-l-4 border-accent pl-4">
                            <p className="font-semibold text-foreground">{subject.name}</p>
                            <p className="text-sm text-foreground/60">{subject.details}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-6">
                      <div className="p-6 bg-background rounded-xl border border-border">
                        <p className="text-sm text-foreground/60 mb-2">Teaching Approach</p>
                        <p className="text-foreground">{program.approach}</p>
                      </div>

                      <div className="p-6 bg-background rounded-xl border border-border">
                        <p className="text-sm text-foreground/60 mb-2">Fee Range</p>
                        <p className="text-xl font-bold text-primary">{program.fees}</p>
                      </div>

                      <a
                        href="/admissions"
                        className="block w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-center hover:bg-primary/90 transition-colors"
                      >
                        Enroll for This Program
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Our Teaching Methodology
          </h2>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { icon: '🎯', title: 'Concept First', desc: 'Understanding before memorizing' },
              { icon: '👥', title: 'Personalized', desc: 'Individual pace & attention' },
              { icon: '✅', title: 'Regular Tests', desc: 'Track progress continuously' },
              { icon: '💬', title: 'Parent Connect', desc: 'Transparent communication' },
              { icon: '🏆', title: 'Result Focused', desc: 'Measurable improvements' },
            ].map((method, idx) => (
              <div key={idx} className="text-center p-6 rounded-xl bg-background border border-border">
                <div className="text-4xl mb-3">{method.icon}</div>
                <h3 className="font-bold text-foreground mb-2">{method.title}</h3>
                <p className="text-sm text-foreground/60">{method.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
