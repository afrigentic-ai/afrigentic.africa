import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';

const CalculatorTeaser = () => {
  const [hrsWeek, setHrsWeek] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(1500);

  const monthlySaving = Math.floor(hrsWeek * hourlyRate * 4 * 0.6);

  return (
    <section className="py-16 bg-[#1A1210] border-t border-[#2D2018]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#2D2018] border border-[#2D2018] rounded-3xl p-8 md:p-12"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#E8722A]/10 border border-[#E8722A]/20">
              <Calculator className="w-5 h-5 text-[#E8722A]" />
            </div>
            <h3 className="text-2xl font-bold text-[#F5EDE8]">Quick ROI Estimate</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-sm font-medium text-[#A08070] mb-3">
                Hours/week on manual tasks:{" "}
                <span className="text-[#F5EDE8] font-bold">{hrsWeek} hrs</span>
              </label>
              <input
                type="range"
                min={1}
                max={60}
                value={hrsWeek}
                onChange={(e) => setHrsWeek(Number(e.target.value))}
                className="w-full accent-[#E8722A]"
              />
              <div className="flex justify-between text-xs text-[#5C4A3C] mt-1 font-mono">
                <span>1 hr</span><span>60 hrs</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#A08070] mb-3">
                Your hourly rate:{" "}
                <span className="text-[#F5EDE8] font-bold">KES {hourlyRate.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min={500}
                max={10000}
                step={100}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full accent-[#E8722A]"
              />
              <div className="flex justify-between text-xs text-[#5C4A3C] mt-1 font-mono">
                <span>KES 500</span><span>KES 10,000</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-[#1A1210] rounded-2xl border border-[#E8722A]/20">
            <div>
              <p className="text-sm text-[#A08070] mb-1">You could save</p>
              <p className="text-3xl font-bold text-[#E8722A] font-mono">
                KES {monthlySaving.toLocaleString()}
                <span className="text-lg font-medium text-[#A08070]">/month</span>
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E8722A] hover:bg-[#F08C4A] text-[#F5EDE8] font-semibold transition-all duration-200 hover:scale-105 whitespace-nowrap"
            >
              See full breakdown
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CalculatorTeaser;
