import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Faculty - AcademyHub Coaching Center',
  description: 'Meet our experienced teachers. 10+ years of teaching experience. Expert in making complex concepts simple.',
};

const faculty = [
  {
    name: 'Mr. Amit Singh',
    subject: 'Mathematics Specialist',
    experience: '12 years',
    qualification: 'B.Sc, B.Ed',
    bio: 'Passionate about making math concepts crystal clear. Believes every student can excel in mathematics.',
    expertise: ['Problem Solving', 'Geometry', 'Number Theory', 'Competitive Math'],
  },
  {
    name: 'Mrs. Neha Verma',
    subject: 'English & Language Arts',
    experience: '10 years',
    qualification: 'M.A, B.Ed',
    bio: 'Expert in building strong communication skills and literary appreciation in students.',
    expertise: ['Grammar', 'Creative Writing', 'Comprehension', 'Public Speaking'],
  },
  {
    name: 'Ms. Priya Sharma',
    subject: 'Science & General Knowledge',
    experience: '8 years',
    qualification: 'B.Sc, B.Ed',
    bio: 'Makes science exciting through practical experiments and real-world applications.',
    expertise: ['Physics', 'Chemistry', 'Biology', 'Practical Learning'],
  },
  {
    name: 'Mr. Rajesh Patel',
    subject: 'Social Studies & History',
    experience: '9 years',
    qualification: 'M.A, B.Ed',
    bio: 'Brings history to life and helps students understand geography and social concepts.',
    expertise: ['History', 'Geography', 'Civics', 'Current Affairs'],
  },
];

export default function Faculty() {
  return (
    <main>
      <Header />

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Our Faculty
            </h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Expert teachers committed to your child's academic success. All faculty members are qualified and experienced.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {faculty.map((member, idx) => (
              <div key={idx} className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gradient-to-br from-primary/30 to-secondary/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl">{member.name.charAt(0)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{member.name}</h3>
                    <p className="text-accent font-semibold">{member.subject}</p>
                  </div>

                  <div className="flex gap-6 text-sm">
                    <div>
                      <p className="text-foreground/60 text-xs">Experience</p>
                      <p className="font-semibold text-foreground">{member.experience}</p>
                    </div>
                    <div>
                      <p className="text-foreground/60 text-xs">Qualification</p>
                      <p className="font-semibold text-foreground">{member.qualification}</p>
                    </div>
                  </div>

                  <p className="text-foreground/70 leading-relaxed">{member.bio}</p>

                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-foreground/60 mb-3">EXPERTISE AREAS</p>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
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
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Faculty Qualifications & Standards
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: 'All Faculty', value: 'Qualified & Certified' },
              { label: 'Avg Experience', value: '10+ Years' },
              { label: 'Continuous Training', value: 'Regular Workshops' },
              { label: 'Student Feedback', value: '4.8/5 Rating' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-6 rounded-xl bg-background border border-border">
                <p className="text-foreground/60 text-sm mb-2">{stat.label}</p>
                <p className="font-bold text-lg text-primary">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
