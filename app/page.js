import Hero from './components/Hero';
import About from './components/About';
import Treatments from './components/Treatments';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Treatments />
      <Gallery />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
