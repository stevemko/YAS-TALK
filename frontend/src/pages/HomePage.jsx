import Hero from '../components/Hero';
import LanguageMarquee from '../components/LanguageMarquee';
import Services from '../components/Services';
import Showcase from '../components/Showcase';
import AppGallery from '../components/AppGallery';
import Benefits from '../components/Benefits';
import Languages from '../components/Languages';
import LaunchBand from '../components/LaunchBand';
import RoadmapTeaser from '../components/RoadmapTeaser';
import PlansTeaser from '../components/PlansTeaser';
import EventsTeaser from '../components/EventsTeaser';
import DonateBand from '../components/DonateBand';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Faq from '../components/Faq';
import CtaWaitlist from '../components/CtaWaitlist';
import ContactForm from '../components/ContactForm';

export default function HomePage({ data }) {
  return (
    <>
      <Hero />
      <LanguageMarquee />
      <Services services={data.services} />
      <Showcase />
      <AppGallery />
      <Benefits />
      <Languages languages={data.languages} />
      <LaunchBand />
      <RoadmapTeaser />
      <PlansTeaser />
      <EventsTeaser />
      <DonateBand />
      <Testimonials testimonials={data.testimonials} />
      <Team />
      <Faq />
      <CtaWaitlist />
      <ContactForm />
    </>
  );
}
