import { useState } from "react";
import { motion } from "framer-motion";

interface BookkeepingCalculatorProps {
  onTalkToUs?: () => void;
}

const BookkeepingCalculator = ({ onTalkToUs }: BookkeepingCalculatorProps) => {
  const [transactionsDay, setTransactionsDay] = useState(30);
  const [hrsManualEntry, setHrsManualEntry] = useState(2);
  const [accountantVisits, setAccountantVisits] = useState(4);
  const [costPerVisit, setCostPerVisit] = useState(5000);

  const hrsSavedMonth = hrsManualEntry * 22;
  const kesSavedAccountant = accountantVisits * costPerVisit;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Transactions / day: {transactionsDay}
          </label>
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={transactionsDay}
            onChange={(e) => setTransactionsDay(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={200}
            step={5}
            value={transactionsDay}
            onChange={(e) => setTransactionsDay(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Hrs on manual entry / day: {hrsManualEntry}
          </label>
          <input
            type="range"
            min={0}
            max={8}
            step={0.5}
            value={hrsManualEntry}
            onChange={(e) => setHrsManualEntry(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={8}
            step={0.5}
            value={hrsManualEntry}
            onChange={(e) => setHrsManualEntry(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Accountant visits / month: {accountantVisits}
          </label>
          <input
            type="range"
            min={0}
            max={20}
            step={1}
            value={accountantVisits}
            onChange={(e) => setAccountantVisits(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={20}
            step={1}
            value={accountantVisits}
            onChange={(e) => setAccountantVisits(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Cost per visit (KES): {costPerVisit.toLocaleString()}
          </label>
          <input
            type="range"
            min={0}
            max={20000}
            step={500}
            value={costPerVisit}
            onChange={(e) => setCostPerVisit(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={20000}
            step={500}
            value={costPerVisit}
            onChange={(e) => setCostPerVisit(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Hrs saved / month</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {hrsSavedMonth} hrs
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">KES saved on accountant</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            KES {kesSavedAccountant.toLocaleString()}
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> Hours saved = daily entry hours × 22 working days/month (automation handles the data capture, so your team no longer keys in transactions). Accountant saving = visits × cost per visit, automated, categorised books reduce the need for on-site reconciliation sessions.
        </p>
      </div>
    </div>
  );
};

export default BookkeepingCalculator;
