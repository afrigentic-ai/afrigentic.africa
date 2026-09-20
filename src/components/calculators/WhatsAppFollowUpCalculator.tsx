import { useState } from "react";
import { motion } from "framer-motion";

interface WhatsAppFollowUpCalculatorProps {
  onTalkToUs?: () => void;
}

const WhatsAppFollowUpCalculator = ({ onTalkToUs }: WhatsAppFollowUpCalculatorProps) => {
  const [leadsMonth, setLeadsMonth] = useState(100);
  const [followUpRatePct, setFollowUpRatePct] = useState(30);
  const [avgDeal, setAvgDeal] = useState(50000);

  const missedLeads = Math.floor(leadsMonth * (1 - followUpRatePct / 100));
  const extraConversions = Math.floor(missedLeads * 0.15);
  const revenueRecovered = extraConversions * avgDeal;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Leads / month: {leadsMonth}
          </label>
          <input
            type="range"
            min={0}
            max={1000}
            step={10}
            value={leadsMonth}
            onChange={(e) => setLeadsMonth(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={1000}
            step={10}
            value={leadsMonth}
            onChange={(e) => setLeadsMonth(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Current follow-up rate (%): {followUpRatePct}
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={followUpRatePct}
            onChange={(e) => setFollowUpRatePct(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={100}
            step={5}
            value={followUpRatePct}
            onChange={(e) => setFollowUpRatePct(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Avg deal value (KES): {avgDeal.toLocaleString()}
          </label>
          <input
            type="range"
            min={0}
            max={500000}
            step={5000}
            value={avgDeal}
            onChange={(e) => setAvgDeal(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={500000}
            step={5000}
            value={avgDeal}
            onChange={(e) => setAvgDeal(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Missed leads / month</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {missedLeads}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Extra conversions</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {extraConversions}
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
          <span className="font-semibold">How we calculate this:</span> Missed leads = leads that don't get a follow-up at your current rate. Extra conversions apply a 15% conversion rate to those missed leads, a conservative benchmark for warm re-engagement sequences. HubSpot and Salesforce data put automated follow-up conversion at 10–20% depending on sequence quality and timing.
        </p>
      </div>
    </div>
  );
};

export default WhatsAppFollowUpCalculator;
