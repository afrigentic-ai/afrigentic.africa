// Import segmented components
import Hero from '@/components/layouts/home/Hero';
import LuaBand from '@/components/layouts/home/LuaBand';
import Products from '@/components/layouts/home/Products';
import Services from '@/components/layouts/home/Services';
import WhyUs from '@/components/layouts/home/WhyUs';
import CaseStudies from '@/components/layouts/home/CaseStudies';
import Story from '@/components/layouts/home/Story';
import CalculatorTeaser from '@/components/layouts/home/CalculatorTeaser';
import Collaborators from '@/components/layouts/home/Collaborators';
import CallToAction from '@/components/layouts/home/CallToAction';

const HomePage = () => {
  return (
    <div className="min-h-screen pt-0">
      <Hero />
      <LuaBand />
      <Products />
      <Services />
      <WhyUs />
      <CaseStudies />
      <Story />
      <CalculatorTeaser />
      <Collaborators />
      <CallToAction />
    </div>
  );
};

export default HomePage;
