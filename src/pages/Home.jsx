import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Specialties from '../components/Specialties';
import HowItWorks from '../components/HowItWorks';
import WhyIndia from '../components/WhyIndia';
import Hospitals from '../components/Hospitals';
import Doctors from '../components/Doctors';
import PatientStories from '../components/PatientStories';
import Blog from '../components/Blog';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <Specialties />
      <HowItWorks />
      <WhyIndia />
      <Hospitals />
      <Doctors />
      <PatientStories />
      <Blog />
      <CTA />
    </>
  );
};

export default Home;