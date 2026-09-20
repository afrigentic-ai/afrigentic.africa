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
          <label className="block text-sm font-medium text-foreground mb-2">
            CCTV review hrs / day: {cctvHrsDay}
          </label>
          <input
            type="range"
            min={0}
            max={24}
            step={1}
            value={cctvHrsDay}
            onChange={(e) => setCctvHrsDay(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={24}
            step={1}
            value={cctvHrsDay}
            onChange={(e) => setCctvHrsDay(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Number of reviewers: {numReviewers}
          </label>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={numReviewers}
            onChange={(e) => setNumReviewers(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={1}
            max={20}
            step={1}
            value={numReviewers}
            onChange={(e) => setNumReviewers(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Hourly rate (KES): {hourlyRate.toLocaleString()}
          </label>
          <input
            type="range"
            min={0}
            max={5000}
            step={100}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={5000}
            step={100}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Hrs saved / day</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {hrsSavedDay} hrs
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Monthly cost savings</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            KES {monthlySavings.toLocaleString()}
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> AI video analysis processes footage at roughly 5× the speed of a human reviewer, and can run on multiple camera feeds simultaneously. An 80% time reduction is conservative, in practice, the system watches footage your reviewers could never cover in real time. Savings = hours freed × your rate × 22 working days.
        </p>
      </div>
    </div>
  );
};

export default SmartSurveillanceCalculator;
