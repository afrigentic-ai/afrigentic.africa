import { useState } from "react";
import { motion } from "framer-motion";

interface SmartSurveillanceCalculatorProps {
  onTalkToUs?: () => void;
}

const SmartSurveillanceCalculator = ({ onTalkToUs }: SmartSurveillanceCalculatorProps) => {
  const [cctvHrsDay, setCctvHrsDay] = useState(8);
  const [numReviewers, setNumReviewers] = useState(2);
  const [hourlyRate, setHourlyRate] = useState(800);

  const hrsSavedDay = (cctvHrsDay * numReviewers * 0.8).toFixed(1);
  const monthlySavings = Math.floor(
    parseFloat((cctvHrsDay * numReviewers * 0.8).toFixed(1)) * hourlyRate * 22
  );

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#3E2C18] mb-2">
            CCTV review hrs / day: {cctvHrsDay}
          </label>
          <input
            type="range"
            min={0}
            max={24}
            step={1}
            value={cctvHrsDay}
            onChange={(e) => setCctvHrsDay(Number(e.target.value))}
            className="w-full accent-[#3E2C18]"
          />
          <input
            type="number"
            min={0}
            max={24}
            step={1}
            value={cctvHrsDay}
            onChange={(e) => setCctvHrsDay(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-[#E8D7C1] bg-white px-3 py-2 text-sm text-[#3E2C18]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#3E2C18] mb-2">
            Number of reviewers: {numReviewers}
          </label>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={numReviewers}
            onChange={(e) => setNumReviewers(Number(e.target.value))}
            className="w-full accent-[#3E2C18]"
          />
          <input
            type="number"
            min={1}
            max={20}
            step={1}
            value={numReviewers}
            onChange={(e) => setNumReviewers(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-[#E8D7C1] bg-white px-3 py-2 text-sm text-[#3E2C18]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#3E2C18] mb-2">
            Hourly rate (KES): {hourlyRate.toLocaleString()}
          </label>
          <input
            type="range"
            min={0}
            max={5000}
            step={100}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="w-full accent-[#3E2C18]"
          />
          <input
            type="number"
            min={0}
            max={5000}
            step={100}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-[#E8D7C1] bg-white px-3 py-2 text-sm text-[#3E2C18]"
          />
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-[#E8D7C1] bg-[#FAF3E5] p-6 shadow-md"
        >
          <p className="text-sm text-[#8B5E3C]">Hrs saved / day</p>
          <p className="mt-1 text-3xl font-bold text-[#2D6A4F]">
            {hrsSavedDay} hrs
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-[#E8D7C1] bg-[#FAF3E5] p-6 shadow-md"
        >
          <p className="text-sm text-[#8B5E3C]">Monthly cost savings</p>
          <p className="mt-1 text-3xl font-bold text-[#2D6A4F]">
            KES {monthlySavings.toLocaleString()}
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-[#2D6A4F] font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-[#8B7355] bg-[#F0E8D8] rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> AI video analysis processes footage at roughly 5× the speed of a human reviewer, and can run on multiple camera feeds simultaneously. An 80% time reduction is conservative — in practice, the system watches footage your reviewers could never cover in real time. Savings = hours freed × your rate × 22 working days.
        </p>
      </div>
    </div>
  );
};

export default SmartSurveillanceCalculator;
