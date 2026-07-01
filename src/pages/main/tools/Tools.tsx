import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import TimeSavedCalculator from "../../../components/calculators/TimeSavedCalculator";
import ROICalculator from "../../../components/calculators/ROICalculator";
import WhatsAppFollowUpCalculator from "../../../components/calculators/WhatsAppFollowUpCalculator";
import BookkeepingCalculator from "../../../components/calculators/BookkeepingCalculator";
import SocialMediaCalculator from "../../../components/calculators/SocialMediaCalculator";
import DeadLeadsCalculator from "../../../components/calculators/DeadLeadsCalculator";
import SmartSurveillanceCalculator from "../../../components/calculators/SmartSurveillanceCalculator";
import EmailAutomationCalculator from "../../../components/calculators/EmailAutomationCalculator";
import PersonalReportingCalculator from "../../../components/calculators/PersonalReportingCalculator";
import { EmailOptionsModal } from "../../../components/modals/EmailOptionsModal";
import { ContactFormModal } from "../../../components/modals/ContactFormModal";
import { CONTACT_EMAIL } from "../../../config/contacts";

const tabs = [
  { value: "time-saved", label: "Time Saved", Component: TimeSavedCalculator },
  { value: "roi", label: "ROI", Component: ROICalculator },
  { value: "whatsapp", label: "WhatsApp", Component: WhatsAppFollowUpCalculator },
  { value: "email", label: "Email", Component: EmailAutomationCalculator },
  { value: "dead-leads", label: "Dead Leads", Component: DeadLeadsCalculator },
  { value: "bookkeeping", label: "Bookkeeping", Component: BookkeepingCalculator },
  { value: "surveillance", label: "Surveillance", Component: SmartSurveillanceCalculator },
  { value: "social-media", label: "Social Media", Component: SocialMediaCalculator },
  { value: "reporting", label: "Reporting", Component: PersonalReportingCalculator },
];

const Tools = () => {
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const validTabs = tabs.map((t) => t.value);
  const defaultTab = tabParam && validTabs.includes(tabParam) ? tabParam : "time-saved";

  const [emailOptionsOpen, setEmailOptionsOpen] = useState(false);
  const [contactFormOpen, setContactFormOpen] = useState(false);

  const handleTalkToUs = () => setEmailOptionsOpen(true);

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#3E2C18]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#3e2c1c] via-[#4a3423] to-[#5c4330] py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold md:text-5xl"
          >
            Calculate Your Automation ROI
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-white/80"
          >
            See exactly how much time and money Afrigentic can save your business
            &mdash; before making any commitment.
          </motion.p>
        </div>
      </section>

      {/* Tabs section */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <Tabs.Root defaultValue={defaultTab}>
            <Tabs.List className="mb-10 flex gap-2 overflow-x-auto pb-2">
              {tabs.map((tab) => (
                <Tabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors data-[state=active]:bg-[#3E2C18] data-[state=active]:text-white data-[state=inactive]:text-[#3E2C18] data-[state=inactive]:hover:bg-[#E8D7C1]"
                >
                  {tab.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            {tabs.map((tab) => {
              const Component = tab.Component;
              return (
                <Tabs.Content key={tab.value} value={tab.value}>
                  <Component onTalkToUs={handleTalkToUs} />
                </Tabs.Content>
              );
            })}
          </Tabs.Root>
        </div>
      </section>

      <EmailOptionsModal
        isOpen={emailOptionsOpen}
        onClose={() => setEmailOptionsOpen(false)}
        onOpenEmailApp={() => {
          window.location.href = `mailto:${CONTACT_EMAIL}`;
          setEmailOptionsOpen(false);
        }}
        onWriteOnSite={() => {
          setEmailOptionsOpen(false);
          setContactFormOpen(true);
        }}
      />

      <ContactFormModal
        isOpen={contactFormOpen}
        onClose={() => setContactFormOpen(false)}
      />
    </div>
  );
};

export default Tools;
