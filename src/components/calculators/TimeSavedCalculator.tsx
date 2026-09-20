import { useState } from "react";
import { motion } from "framer-motion";

interface TimeSavedCalculatorProps {
  onTalkToUs?: () => void;
}

const TimeSavedCalculator = ({ onTalkToUs }: TimeSavedCalculatorProps) => {
  const [taskHrsWeek, setTaskHrsWeek] = useState(20);
  const [hourlyRate, setHourlyRate] = useState(1500);
  const [automationPct, setAutomationPct] = useState(70);

  const hrsSavedWeek = taskHrsWeek * (automationPct / 100);
  const kesSavedMonth = hrsSavedWeek * hourlyRate * 4;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Inputs */}
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Task hours / week: {taskHrsWeek}
          </label>
          <input
            type="range"
            min={0}
            max={80}
            step={1}
            value={taskHrsWeek}
            onChange={(e) => setTaskHrsWeek(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={80}
            step={1}
            value={taskHrsWeek}
            onChange={(e) => setTaskHrsWeek(Number(e.target.value))}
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
            max={10000}
            step={100}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={10000}
            step={100}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Automation potential (%): {automationPct}
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={automationPct}
            onChange={(e) => setAutomationPct(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={100}
            step={5}
            value={automationPct}
            onChange={(e) => setAutomationPct(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Hours saved / week</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {hrsSavedWeek.toFixed(1)} hrs
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">KES saved / month</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            KES {kesSavedMonth.toLocaleString()}
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> Hours saved = task hours × automation %. Monthly saving = hours saved × hourly rate × 4 weeks. The automation % is your estimate of how much of those hours a workflow system can handle. McKinsey estimates 60–70% of routine cognitive work is automatable with technology available today.
        </p>
      </div>
    </div>
  );
};

export default TimeSavedCalculator;
