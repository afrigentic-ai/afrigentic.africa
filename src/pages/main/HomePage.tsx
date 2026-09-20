// Import segmented components
import Hero from '@/components/layouts/home/Hero';
import Partnerships from '@/components/layouts/home/Partnerships';
import Products from '@/components/layouts/home/Products';
import WhyUs from '@/components/layouts/home/WhyUs';
import CaseStudies from '@/components/layouts/home/CaseStudies';
import Story from '@/components/layouts/home/Story';
// Parked with the Tools page: this section exists to link there.
// import CalculatorTeaser from '@/components/layouts/home/CalculatorTeaser';
import CallToAction from '@/components/layouts/home/CallToAction';

const HomePage = () => {
  return (
    <div className="min-h-screen pt-0">
      <Hero />
      <Partnerships />
      <Products />
      <WhyUs />
      <CaseStudies />
      <Story />
      {/* <CalculatorTeaser /> */}
      <CallToAction />
    </div>
  );
};

export default HomePage;
