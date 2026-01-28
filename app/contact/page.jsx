import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Contact Us - AcademyHub Coaching Center',
  description: 'Contact AcademyHub. Location, timings, phone, and WhatsApp. Free demo class available.',
};

export default function Contact() {
  return (
    <main>
      <Header />

      <section className="py-12 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Get in Touch
            </h1>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Have questions? We're here to help. Reach out to us via any medium convenient for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">Location</h3>
                  <p className="text-foreground/70">
                    335/14 chaman pura, prem nagar
                    <br />
                    Near Saini Dharamshala
                    <br />
                    Rohtak, Haryana - 124001
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold text-sm mt-2 inline-block hover:text-primary/80"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">Phone</h3>
                  <p className="text-foreground/70 mb-2">Call us during working hours</p>
                  <a
                    href="tel:+91 9215036736"
                    className="text-primary font-bold text-lg hover:text-primary/80 block"
                  >
                    +91 9215036736
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="text-secondary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">WhatsApp</h3>
                  <p className="text-foreground/70 mb-2">Quick queries and demo booking</p>
                  <a
                    href="https://wa.me/9215036736"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-bold hover:text-primary/80 block"
                  >
                    Message on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">Email</h3>
                  <p className="text-foreground/70 mb-2">For detailed inquiries</p>
                  <a
                    href="mailto:info@academyhub.local"
                    className="text-primary font-bold hover:text-primary/80 block"
                  >
                    info@academyhub.local
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h3 className="font-bold text-lg text-foreground mb-6">Class Timings</h3>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Clock size={20} className="text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Morning Batches</p>
                      <p className="text-foreground/60 text-sm">6:00 AM - 8:00 AM</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Clock size={20} className="text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Afternoon Batches</p>
                      <p className="text-foreground/60 text-sm">2:00 PM - 4:00 PM</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Clock size={20} className="text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">Evening Batches</p>
                      <p className="text-foreground/60 text-sm">4:30 PM - 6:30 PM</p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-foreground/60 mt-6 pt-6 border-t border-border">
                  <strong>Open:</strong> Monday - Saturday
                  <br />
                  <strong>Closed:</strong> Sundays & Public Holidays
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-primary text-primary-foreground">
                <h3 className="font-bold text-lg mb-4">Why Visit Us?</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2">
                    <span className="text-lg">✓</span>
                    <span>Free demo class for first-time students</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-lg">✓</span>
                    <span>Meet our faculty & tour the center</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-lg">✓</span>
                    <span>Personalized learning plan discussion</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-lg">✓</span>
                    <span>Zero obligation - just guidance</span>
                  </li>
                </ul>

                <a
                  href="/admissions"
                  className="block w-full mt-6 px-4 py-2 bg-white text-primary rounded-lg font-bold text-center hover:bg-primary-foreground transition-colors"
                >
                  Book Your Demo Now
                </a>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-card border border-border">
            <h3 className="font-bold text-2xl text-foreground mb-6">Location Map</h3>
            <div className="w-full h-96 bg-background rounded-xl flex items-center justify-center border border-border">
              <div className="text-center text-foreground/60">
                <MapPin size={48} className="mx-auto mb-4 opacity-50" />
                <p>Embedded Google Map</p>
                <p className="text-sm mt-2">123 Education Plaza, City Center</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
