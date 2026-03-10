import Hero from '../components/Hero';
import FeaturedAndWhyChooseUs from '../components/FeaturedAndWhyChooseUs';
import ServicesAndDestinations from '../components/ServicesAndDestinations';
import TrustedByTravelers from '../components/TrustedByTravelers';
import CTA from '../components/CTA';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <main>
      <SEO 
        title="Sanju Tours | Discover the Wonders of Sri Lanka" 
        description="Experience the magic of Sri Lanka with Sanju Tours. We offer customized travel packages, private drivers, and unforgettable experiences across the island."
      />
      <Hero />
      <FeaturedAndWhyChooseUs />
      <ServicesAndDestinations />
      <TrustedByTravelers />
      <CTA />
    </main>
  );
}
