import { useState } from "react";
import { motion } from "framer-motion";

interface EmailAutomationCalculatorProps {
  onTalkToUs?: () => void;
}

const EmailAutomationCalculator = ({ onTalkToUs }: EmailAutomationCalculatorProps) => {
  const [emailsWeek, setEmailsWeek] = useState(200);
  const [hrsSpentWeek, setHrsSpentWeek] = useState(8);
  const [currentReplyRatePct, setCurrentReplyRatePct] = useState(20);

  const hrsSaved = (hrsSpentWeek * 0.6).toFixed(1);
  const replyRateImprovement = Math.min(
    100,
    Math.floor(currentReplyRatePct * 1.3)
  );

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Emails / week: {emailsWeek}
          </label>
          <input
            type="range"
            min={0}
            max={2000}
            step={10}
            value={emailsWeek}
            onChange={(e) => setEmailsWeek(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={2000}
            step={10}
            value={emailsWeek}
            onChange={(e) => setEmailsWeek(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Hrs spent on email / week: {hrsSpentWeek}
          </label>
          <input
            type="range"
            min={0}
            max={40}
            step={1}
            value={hrsSpentWeek}
            onChange={(e) => setHrsSpentWeek(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={40}
            step={1}
            value={hrsSpentWeek}
            onChange={(e) => setHrsSpentWeek(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Current reply rate (%): {currentReplyRatePct}
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={currentReplyRatePct}
            onChange={(e) => setCurrentReplyRatePct(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={100}
            step={1}
            value={currentReplyRatePct}
            onChange={(e) => setCurrentReplyRatePct(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>
      </div>

      <div className="space-y-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Hrs saved / week</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {hrsSaved} hrs
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Projected reply rate</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {replyRateImprovement}%
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> A 60% time saving reflects automation of routine replies, sorting, and scheduling, McKinsey reports email accounts for 28% of the average worker's week. The 30% reply rate improvement is based on personalisation and optimal send-time data from Mailchimp and Campaign Monitor benchmarks.
        </p>
      </div>
    </div>
  );
};

export default EmailAutomationCalculator;
