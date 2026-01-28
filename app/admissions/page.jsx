import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AdmissionForm } from '@/components/admission-form';
import { CheckCircle, Phone, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Admissions - AcademyHub Coaching Center',
  description: 'Admission form for AcademyHub. Enroll today and get a free demo class. Personalized coaching for UKG-8th class students.',
};

export default function Admissions() {
  return (
    <main>
      <Header />

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Admission Enquiry
            </h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Take the first step towards academic excellence. Fill the form below and we'll get back to you shortly with a free demo class offer.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-primary" size={24} />
              </div>
              <h3 className="font-bold text-foreground mb-2">Free Demo Class</h3>
              <p className="text-sm text-foreground/60">Experience our teaching methodology firsthand</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="text-secondary" size={24} />
              </div>
              <h3 className="font-bold text-foreground mb-2">Quick Response</h3>
              <p className="text-sm text-foreground/60">We reach out within 24 hours</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Phone className="text-accent" size={24} />
              </div>
              <h3 className="font-bold text-foreground mb-2">Personalized Plan</h3>
              <p className="text-sm text-foreground/60">Customized learning plan for your child</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-8 md:p-12">
                <h2 className="text-2xl font-bold text-foreground mb-6">Tell Us About Your Child</h2>
                <AdmissionForm />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-primary text-primary-foreground rounded-2xl p-8">
                <h3 className="font-bold text-lg mb-4">Need Immediate Help?</h3>
                <p className="text-primary-foreground/90 text-sm mb-6">
                  Get in touch with our counselors directly for quick assistance.
                </p>

                <div className="space-y-3">
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-3 p-3 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                  >
                    <Phone size={20} className="flex-shrink-0" />
                    <div>
                      <p className="text-xs opacity-75">Call Now</p>
                      <p className="font-semibold">+91 98765 43210</p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                  >
                    <MessageCircle size={20} className="flex-shrink-0" />
                    <div>
                      <p className="text-xs opacity-75">WhatsApp</p>
                      <p className="font-semibold">Message Us</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-8 space-y-6">
                <div>
                  <h3 className="font-bold text-foreground mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3 text-sm">
                    {[
                      'Expert faculty with 10+ years experience',
                      'Personalized learning approach',
                      'Small batch sizes',
                      'Regular progress tracking',
                      'Affordable fees',
                      'Flexible timing options',
                    ].map((reason, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-primary font-bold">✓</span>
                        <span className="text-foreground/70">{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-secondary/10 rounded-lg p-4">
                  <p className="text-sm text-foreground/70">
                    <strong>Limited Seats Available</strong> in each batch. Early enrollment ensures your preferred batch timing.
                  </p>
                </div>
              </div>

              <div className="bg-accent/10 rounded-2xl border border-accent/20 p-6">
                <h3 className="font-bold text-foreground mb-3">Process</h3>
                <ol className="space-y-3 text-sm">
                  <li className="flex gap-3">
                    <span className="font-bold text-accent">1</span>
                    <span className="text-foreground/70">Submit enquiry form</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-accent">2</span>
                    <span className="text-foreground/70">We confirm demo class</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-accent">3</span>
                    <span className="text-foreground/70">Experience our teaching</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-accent">4</span>
                    <span className="text-foreground/70">Get personalized plan</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-accent">5</span>
                    <span className="text-foreground/70">Enroll & start learning</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
