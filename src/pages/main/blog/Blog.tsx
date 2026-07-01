import { motion } from "framer-motion";
import { Calendar, ArrowRight, User } from "lucide-react";
import { CONTACT_PHONE } from "../../../config/contacts";

const blogPosts = [
  {
    title: "How African Businesses Are Using Automation to Scale Smarter",
    excerpt: "From small enterprises to established brands, automation is becoming Africa's silent growth engine. Here's how Afrigentic is helping businesses unlock productivity through custom AI systems.",
    date: "October 10, 2025",
    author: "Afrigentic Insights Team",
    category: "Business Automation",
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "The Future of AI Accessibility in Africa",
    excerpt: "AI shouldn't be exclusive — it should be accessible. We break down what it takes to make artificial intelligence an inclusive force for progress across Africa's industries.",
    date: "September 22, 2025",
    author: "Afrigentic Research",
    category: "AI Inclusion",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "5 Everyday Business Problems Automation Can Solve Instantly",
    excerpt: "From tracking expenses to managing client communication, learn the top automation ideas that can immediately free up your team's time and focus.",
    date: "August 15, 2025",
    author: "Afrigentic Team",
    category: "Productivity",
    image: "https://images.unsplash.com/photo-1603791452906-c4b40f9c7ed7?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Why Data is the Lifeblood of African Innovation",
    excerpt: "As Africa accelerates its digital transformation, structured and reliable data becomes central to the success of AI-driven innovation.",
    date: "July 28, 2025",
    author: "Afrigentic Editorial",
    category: "Data & Innovation",
    image: "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1000&q=80",
  },
];

const Blog = () => {
  return (
    <main className="min-h-screen bg-[#1A1210] text-[#F5EDE8]">
      {/* Hero */}
      <section className="relative py-24 bg-[#2D2018] border-b border-[#2D2018] text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E8722A] opacity-[0.05] blur-[100px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-4">Journal</p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-[#F5EDE8] tracking-tight"
          >
            Afrigentic Insights
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-xl text-[#A08070] max-w-3xl mx-auto"
          >
            Stories, strategies, and deep dives on how AI and automation are transforming Africa's business landscape.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-[#1A1210]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl overflow-hidden border border-[#2D2018] bg-[#2D2018] hover:border-[#E8722A]/40 hover:shadow-[0_0_24px_rgba(232,114,42,0.08)] transition-all duration-300 group"
              >
                <div className="relative w-full h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-[#E8722A] text-[#F5EDE8] text-xs font-mono tracking-widest uppercase px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col justify-between h-60">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-[#F5EDE8] group-hover:text-[#E8722A] transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-[#A08070] text-sm leading-relaxed">{post.excerpt}</p>
                  </div>
                  <div className="flex justify-between items-center text-[#5C4A3C] text-xs font-mono mt-4 pt-4 border-t border-[#2D2018]">
                    <div className="flex items-center gap-1.5">
                      <User size={12} /> {post.author}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={12} /> {post.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#2D2018] border-t border-[#2D2018] text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#F5EDE8] tracking-tight">
            Want to Feature Your Story?
          </h2>
          <p className="text-[#A08070] mb-10 text-lg">
            We love highlighting innovators, founders, and brands leveraging AI for impact. Let's share your journey with the world.
          </p>
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="inline-flex items-center gap-2 justify-center px-10 py-4 rounded-full bg-[#E8722A] hover:bg-[#F08C4A] text-[#F5EDE8] font-semibold text-lg shadow-[0_0_20px_rgba(232,114,42,0.3)] hover:shadow-[0_0_32px_rgba(232,114,42,0.5)] transition-all duration-300 hover:scale-105"
          >
            Book a Chat with Afrigentic <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Blog;
