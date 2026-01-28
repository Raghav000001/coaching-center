import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { WhyChooseUs } from '@/components/why-choose-us';
import { ProgramsPreview } from '@/components/programs-preview';
import { TestimonialsPreview } from '@/components/testimonials-preview';
import { FaqSection } from '@/components/faq-section';
import { CtaSection } from '@/components/cta-section';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'AcademyHub - Tuition Center for UKG to 8th Class',
  description: 'Expert coaching for kids. Fundamental mastery, experienced faculty, proven results. Free demo class available. Enroll today!',
  keywords: 'tuition center, coaching classes, kids tuition, academic improvement, fundamental mastery, UKG to 8th class',
};

export default function Home() {
  return (
    <main className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org/',
            '@type': 'LocalBusiness',
            name: 'AcademyHub',
            description: 'Tuition center for UKG to 8th class students with expert coaching',
            url: 'https://academyhub.local',
            telephone: '+91 98765 43210',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '123 Education Plaza, City Center',
              addressLocality: 'City',
              postalCode: '123456',
              addressCountry: 'IN',
            },
            priceRange: '₹4000-₹8000',
            areaServed: ['UKG', 'LKG', 'KG', 'Class 1-8'],
          }),
        }}
      />
      <Header />
      <Hero />
      <WhyChooseUs />
      <ProgramsPreview />
      <TestimonialsPreview />
      <FaqSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
