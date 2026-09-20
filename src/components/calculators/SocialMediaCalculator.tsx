import { useState } from "react";
import { motion } from "framer-motion";

interface SocialMediaCalculatorProps {
  onTalkToUs?: () => void;
}

const SocialMediaCalculator = ({ onTalkToUs }: SocialMediaCalculatorProps) => {
  const [postsWeek, setPostsWeek] = useState(5);
  const [hrsPerPost, setHrsPerPost] = useState(2);
  const [hourlyRate, setHourlyRate] = useState(1500);
  const [monthlyLeadsSocial, setMonthlyLeadsSocial] = useState(20);

  const hrsSavedWeek = (postsWeek * hrsPerPost * 0.7).toFixed(1);
  const estimatedLeadUplift = Math.floor(monthlyLeadsSocial * 0.2);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Posts / week: {postsWeek}
          </label>
          <input
            type="range"
            min={0}
            max={30}
            step={1}
            value={postsWeek}
            onChange={(e) => setPostsWeek(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={30}
            step={1}
            value={postsWeek}
            onChange={(e) => setPostsWeek(Number(e.target.value))}
            className="mt-2 w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Hrs per post: {hrsPerPost}
          </label>
          <input
            type="range"
            min={0}
            max={5}
            step={0.5}
            value={hrsPerPost}
            onChange={(e) => setHrsPerPost(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={5}
            step={0.5}
            value={hrsPerPost}
            onChange={(e) => setHrsPerPost(Number(e.target.value))}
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
            Monthly leads from social: {monthlyLeadsSocial}
          </label>
          <input
            type="range"
            min={0}
            max={500}
            step={5}
            value={monthlyLeadsSocial}
            onChange={(e) => setMonthlyLeadsSocial(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <input
            type="number"
            min={0}
            max={500}
            step={5}
            value={monthlyLeadsSocial}
            onChange={(e) => setMonthlyLeadsSocial(Number(e.target.value))}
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
            {hrsSavedWeek} hrs
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl border border-border border-l-2 border-l-signal bg-card p-6 shadow-md"
        >
          <p className="text-sm text-muted-foreground">Estimated extra leads / month</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {estimatedLeadUplift}
          </p>
        </motion.div>

        <button
          onClick={onTalkToUs}
          className="mt-4 inline-block text-primary-strong font-medium hover:underline"
        >
          Talk to us about this &rarr;
        </button>
        <p className="mt-4 text-xs text-muted-foreground bg-accent rounded-xl px-4 py-3 leading-relaxed">
          <span className="font-semibold">How we calculate this:</span> A 70% time reduction is consistent with AI drafting tools that handle research, copywriting, and scheduling, Buffer and Later report 60–75% time savings on content workflows. Lead uplift uses 20%: consistent, well-timed posting increases organic reach; this is a conservative estimate drawn from social media automation studies.
        </p>
      </div>
    </div>
  );
};

export default SocialMediaCalculator;
