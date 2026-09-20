import { useState } from "react";
import { motion } from "framer-motion";

interface DeadLeadsCalculatorProps {
  onTalkToUs?: () => void;
}

const DeadLeadsCalculator = ({ onTalkToUs }: DeadLeadsCalculatorProps) => {
  const [deadLeads, setDeadLeads] = useState(200);
  const [avgDealValue, setAvgDealValue] = useState(80000);
  const [reEngagementPct, setReEngagementPct] = useState(5);

  const extraDeals = Math.max(
    0,
    Math.floor(deadLeads * (0.25 - reEngagementPct / 100))
  );
  const revenueRecovered = extraDeals * avgDealValue;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Dead leads in database: {deadLeads}
          </label>
          <input
            type="range"
            min={0}
            max={5000}
            step={50}
            value={deadLeads}
            onChange={(e) => setDeadLeads(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={5000}
            step={50}
            value={deadLeads}
            onChange={(e) => setDeadLeads(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Avg deal value (KES): {avgDealValue.toLocaleString()}
          </label>
          <input
            type="range"
            min={0}
            max={1000000}
            step={10000}
            value={avgDealValue}
            onChange={(e) => setAvgDealValue(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={1000000}
            step={10000}
            value={avgDealValue}
            onChange={(e) => setAvgDealValue(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Current re-engagement rate (%): {reEngagementPct}
          </label>
          <input
            type="range"
            min={0}
            max={50}
            step={1}
            value={reEngagementPct}
            onChange={(e) => setReEngagementPct(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={50}
            step={1}
            value={reEngagementPct}
            onChange={(e) => setReEngagementPct(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Extra deals closed / month</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {extraDeals}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Revenue recovered</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            KES {revenueRecovered.toLocaleString()}
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> Industry benchmarks (Marketo, Salesforce) show well-timed automated re-engagement campaigns convert up to 25% of cold leads. This calculator shows the gap between your current re-engagement rate and that ceiling, the incremental deals an AI-timed sequence would close that manual outreach misses.
        </p>
      </div>
    </div>
  );
};

export default DeadLeadsCalculator;
