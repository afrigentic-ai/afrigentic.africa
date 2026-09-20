import { useState } from "react";
import { motion } from "framer-motion";

interface PersonalReportingCalculatorProps {
  onTalkToUs?: () => void;
}

const PersonalReportingCalculator = ({ onTalkToUs }: PersonalReportingCalculatorProps) => {
  const [reportsMonth, setReportsMonth] = useState(8);
  const [hrsPerReport, setHrsPerReport] = useState(3);
  const [hourlyRate, setHourlyRate] = useState(2000);

  const timeFreed = (reportsMonth * hrsPerReport * 0.75).toFixed(1);
  const annualisedSaving = Math.floor(
    parseFloat((reportsMonth * hrsPerReport * 0.75).toFixed(1)) *
      hourlyRate *
      12
  );

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Reports / month: {reportsMonth}
          </label>
          <input
            type="range"
            min={0}
            max={50}
            step={1}
            value={reportsMonth}
            onChange={(e) => setReportsMonth(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={50}
            step={1}
            value={reportsMonth}
            onChange={(e) => setReportsMonth(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Hrs per report: {hrsPerReport}
          </label>
          <input
            type="range"
            min={0}
            max={10}
            step={0.5}
            value={hrsPerReport}
            onChange={(e) => setHrsPerReport(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={10}
            step={0.5}
            value={hrsPerReport}
            onChange={(e) => setHrsPerReport(Number(e.target.value))}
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
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Time freed / month</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {timeFreed} hrs
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Annualised saving</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            KES {annualisedSaving.toLocaleString()}
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> Analyst surveys consistently show 70–80% of report-building time is spent on data collection and formatting, not analysis. Automation handles that 75%, leaving only the judgement calls to you. Annualised saving = monthly hours freed × hourly rate × 12 months.
        </p>
      </div>
    </div>
  );
};

export default PersonalReportingCalculator;
