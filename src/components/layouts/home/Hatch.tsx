import { LucideArrowUpRightFromCircle } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

const Community = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center py-16 px-6 md:px-20 bg-background border-t border-border">
      {/* Image */}
      <div className="flex-shrink-0 mb-8 md:mb-0 md:mr-12">
        <img
          src="https://www.brookings.edu/wp-content/uploads/2024/03/shutterstock_1927485296.jpg"
          alt="AI in Africa"
          className="w-full max-w-lg md:max-w-2xl h-auto rounded-2xl object-cover shadow-[0_0_40px_rgba(252,106,59,0.1)] border border-border"
          loading="eager"
        />
      </div>

      {/* Text Content */}
      <div className="text-center md:text-left max-w-xl">
        <p className="font-mono text-xs tracking-[3px] uppercase text-primary-strong mb-4">Our Story</p>
        <h2 className="text-4xl sm:text-5xl font-bold mb-5 text-foreground leading-tight tracking-tight">
          Crafting Africa's Intelligent Future
        </h2>
        <p className="text-lg mb-8 text-muted-foreground leading-relaxed">
          We connect M-Pesa, WhatsApp, Bolt, and your CRM into workflows that run themselves. Whether you're reconciling daily transactions, chasing dead leads, or managing a fleet, Afrigentic builds the automation your team has been waiting for.
        </p>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 border border-primary/50 text-primary-strong font-semibold py-2.5 px-5 rounded-full text-base hover:bg-primary hover:text-foreground transition-all duration-200"
        >
          About Us
          <LucideArrowUpRightFromCircle size={16} />
        </Link>
      </div>
    </section>
  );
};

export default Community;
