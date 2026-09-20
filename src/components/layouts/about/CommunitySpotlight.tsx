import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from "lucide-react";

interface CommunitySpotlightProps {
  onSectionChange?: (section: string) => void;
}

const CommunitySpotlight = ({ onSectionChange }: CommunitySpotlightProps) => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const members = [
    {
      name: "Allan Erissat",
      role: "Co-Founder",
      imgSrc: "/images/allan-erissat.png",
      linkedIn: "https://www.linkedin.com/in/aerissat/?originalSubdomain=ke",
    },
    {
      name: "Reagan Langat",
      role: "Co-Founder",
      imgSrc: "/images/reagan-langat.png",
      linkedIn: "https://www.linkedin.com/in/reagan-langat/",
    },
    {
      name: "Tevin Kamau",
      role: "Engineer",
      imgSrc: "/images/tevin-kamau.jpg",
      linkedIn: "https://www.linkedin.com/in/tevinkamau/",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <div ref={sectionRef} className="py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="font-mono text-xs tracking-[3px] uppercase text-[#FC6A3B] mb-4">The Team</p>
        <h2 className="text-3xl font-bold text-[#FFFFFF] mb-3 tracking-tight">
          Meet Afrigentic
        </h2>
        <p className="text-[#9A9A9A] max-w-xl mx-auto">
          The talented individuals driving innovation across Africa's AI automation space.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {members.map((member, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-[#171717] border border-[#1F1F1F] rounded-2xl p-6 w-64 transition-all duration-300 hover:-translate-y-2 hover:border-[#FC6A3B]/40 hover:shadow-[0_0_24px_rgba(252, 106, 59,0.1)]"
          >
            <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-2 border-[#1F1F1F] group-hover:border-[#FC6A3B]/50 transition-colors">
              <img
                src={member.imgSrc}
                alt={member.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h3 className="text-base font-semibold text-[#FFFFFF] text-center">{member.name}</h3>
            {member.role && (
              <p className="text-xs text-[#FC6A3B] font-mono tracking-wide text-center mt-1">{member.role}</p>
            )}
            {member.linkedIn && (
              <div className="flex justify-center mt-3">
                <a
                  href={member.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6A6A6A] hover:text-[#FC6A3B] transition-colors"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <Linkedin size={18} />
                </a>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CommunitySpotlight;
