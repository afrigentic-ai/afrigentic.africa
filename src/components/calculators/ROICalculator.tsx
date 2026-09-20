import { useState } from "react";
import { motion } from "framer-motion";

interface ROICalculatorProps {
  onTalkToUs?: () => void;
}

const ROICalculator = ({ onTalkToUs }: ROICalculatorProps) => {
  const [monthlyRevenue, setMonthlyRevenue] = useState(500000);
  const [adminTimePct, setAdminTimePct] = useState(30);
  const [afrigenticCost, setAfrigenticCost] = useState(50000);

  const adminCostMonth = monthlyRevenue * (adminTimePct / 100);
  const roi = Math.max(
    0,
    ((adminCostMonth - afrigenticCost) / afrigenticCost) * 100
  );
  const paybackMonths =
    afrigenticCost > 0 ? (afrigenticCost / adminCostMonth).toFixed(1) : "N/A";

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Monthly revenue (KES): {monthlyRevenue.toLocaleString()}
          </label>
          <input
            type="range"
            min={0}
            max={5000000}
            step={10000}
            value={monthlyRevenue}
            onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={5000000}
            step={10000}
            value={monthlyRevenue}
            onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Admin time (%): {adminTimePct}
          </label>
          <input
            type="range"
            min={0}
            max={80}
            step={5}
            value={adminTimePct}
            onChange={(e) => setAdminTimePct(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={80}
            step={5}
            value={adminTimePct}
            onChange={(e) => setAdminTimePct(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Afrigentic cost (KES): {afrigenticCost.toLocaleString()}
          </label>
          <input
            type="range"
            min={0}
            max={200000}
            step={5000}
            value={afrigenticCost}
            onChange={(e) => setAfrigenticCost(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={200000}
            step={5000}
            value={afrigenticCost}
            onChange={(e) => setAfrigenticCost(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Admin cost / month</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            KES {adminCostMonth.toLocaleString()}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">ROI</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {roi.toFixed(0)}%
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Payback</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {paybackMonths} months
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> Admin cost = monthly revenue × the % your team spends on admin. ROI = (admin cost freed − Afrigentic fee) ÷ Afrigentic fee × 100. Payback = months until the automation pays for itself from recovered admin budget. A 30% admin time share is typical for SMEs; Deloitte SME benchmarks put it at 20–40%.
        </p>
      </div>
    </div>
  );
};

export default ROICalculator;
