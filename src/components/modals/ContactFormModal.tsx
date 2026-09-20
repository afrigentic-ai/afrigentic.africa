import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, LoaderCircle, Paperclip } from "lucide-react";

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setStatusMessage(null);
    setStatusType(null);
  }, [isOpen]);

  const attachmentLabel = useMemo(() => {
    if (!attachment) return "Optional attachment";
    const kb = Math.round(attachment.size / 1024);
    return `${attachment.name} (${kb} KB)`;
  }, [attachment]);

  const resetForm = () => {
    setSenderEmail("");
    setSubject("");
    setMessage("");
    setAttachment(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);
    setStatusType(null);

    try {
      const formData = new FormData();
      formData.append("senderEmail", senderEmail.trim());
      formData.append("subject", subject.trim());
      formData.append("message", message.trim());
      if (attachment) formData.append("attachment", attachment);

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      let payload: { error?: string; message?: string } | null = null;
      const contentType = response.headers.get("content-type");
      if (contentType?.includes("application/json")) {
        payload = await response.json();
      }

      if (!response.ok) {
        const errorMsg = payload?.error || "Unable to send message right now. Please try again later.";
        throw new Error(errorMsg);
      }

      setStatusType("success");
      setStatusMessage(payload?.message || "Message sent.");
      resetForm();
    } catch (error) {
      setStatusType("error");
      setStatusMessage(
        error instanceof Error ? error.message : "Unable to send message right now."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[210] flex items-center justify-center p-4 sm:p-6"
        style={{ background: "rgba(14, 10, 8, 0.85)", backdropFilter: "blur(8px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Contact form"
          className="w-full max-w-xl rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-2xl"
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-foreground">Contact Afrigentic</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact form"
              className="h-9 w-9 rounded-lg border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center"
            >
              <X size={16} />
            </button>
          </div>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="senderEmail" className="text-sm font-medium text-muted-foreground">
                Your email
              </label>
              <input
                id="senderEmail"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-foreground outline-none focus:border-primary/60 text-sm placeholder-muted-foreground/70"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label htmlFor="subject" className="text-sm font-medium text-muted-foreground">
                Title
              </label>
              <input
                id="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-foreground outline-none focus:border-primary/60 text-sm placeholder-muted-foreground/70"
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium text-muted-foreground">
                Body
              </label>
              <textarea
                id="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full min-h-36 rounded-lg border border-border bg-background px-3.5 py-2.5 text-foreground outline-none focus:border-primary/60 resize-y text-sm placeholder-muted-foreground/70"
                placeholder="Write your message..."
              />
            </div>

            <div>
              <label
                htmlFor="attachment"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-pointer"
              >
                <Paperclip size={14} />
                {attachmentLabel}
              </label>
              <input
                id="attachment"
                type="file"
                className="sr-only"
                onChange={(e) => setAttachment(e.target.files?.[0] ?? null)}
              />
            </div>

            {statusMessage && (
              <p className={statusType === "success" ? "text-sm text-signal" : "text-sm text-destructive"}>
                {statusMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-primary hover:bg-brand-orange-light text-foreground font-semibold py-2.5 px-4 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {submitting && <LoaderCircle size={16} className="animate-spin" />}
              {submitting ? "Sending..." : "Send message"}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
